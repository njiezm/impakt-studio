<?php

namespace Tests\Feature;

use App\Mail\NewsletterConfirmMail;
use App\Mail\NewsletterWelcomeMail;
use App\Models\NewsletterSubscriber;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\URL;
use Tests\TestCase;

class NewsletterTest extends TestCase
{
    use RefreshDatabase;

    public function test_inscription_en_attente_puis_email_de_confirmation(): void
    {
        Mail::fake();

        $this->post(route('newsletter.subscribe'), ['email' => 'abo@example.com'])
            ->assertRedirect()
            ->assertSessionHas('newsletter_success');

        $subscriber = NewsletterSubscriber::where('email', 'abo@example.com')->firstOrFail();
        $this->assertNull($subscriber->confirmed_at, "L'inscription ne doit pas être active avant confirmation.");
        $this->assertFalse($subscriber->is_active);

        Mail::assertSent(NewsletterConfirmMail::class, fn ($mail) => $mail->hasTo('abo@example.com'));
        Mail::assertNotSent(NewsletterWelcomeMail::class);
    }

    public function test_le_lien_signe_confirme_l_inscription(): void
    {
        Mail::fake();
        $subscriber = NewsletterSubscriber::create(['email' => 'abo@example.com', 'source' => 'footer']);

        $url = URL::temporarySignedRoute('newsletter.confirm', now()->addDays(7), ['subscriber' => $subscriber->id]);

        $this->get($url)->assertOk()->assertSee('Inscription confirmée');

        $subscriber->refresh();
        $this->assertNotNull($subscriber->confirmed_at);
        $this->assertTrue($subscriber->is_active);
        Mail::assertSent(NewsletterWelcomeMail::class);
    }

    public function test_lien_de_confirmation_non_signe_refuse(): void
    {
        $subscriber = NewsletterSubscriber::create(['email' => 'abo@example.com', 'source' => 'footer']);

        $this->get(route('newsletter.confirm', $subscriber))->assertForbidden();

        $this->assertNull($subscriber->fresh()->confirmed_at);
    }

    public function test_les_erreurs_newsletter_sont_dans_leur_propre_sac(): void
    {
        $this->from(route('contact'))
            ->post(route('newsletter.subscribe'), ['email' => 'pas-un-email'])
            ->assertSessionHasErrorsIn('newsletter', 'email')
            ->assertSessionDoesntHaveErrors('email'); // le sac par défaut (formulaire de devis) reste vide
    }

    public function test_l_inscription_est_limitee_en_debit(): void
    {
        Mail::fake();

        for ($i = 0; $i < 5; $i++) {
            $this->post(route('newsletter.subscribe'), ['email' => "abo{$i}@example.com"])->assertRedirect();
        }

        $this->post(route('newsletter.subscribe'), ['email' => 'abo9@example.com'])->assertStatus(429);
    }

    public function test_export_csv_exclut_les_desinscrits_et_les_non_confirmes(): void
    {
        NewsletterSubscriber::create(['email' => 'actif@example.com', 'source' => 'footer', 'confirmed_at' => now()]);
        NewsletterSubscriber::create(['email' => 'parti@example.com', 'source' => 'footer', 'confirmed_at' => now(), 'unsubscribed_at' => now()]);
        NewsletterSubscriber::create(['email' => 'attente@example.com', 'source' => 'footer']);

        $response = $this->actingAs(User::factory()->create())
            ->get(route('admin.newsletter.export'))
            ->assertOk();

        $csv = $response->streamedContent();
        $this->assertStringContainsString('actif@example.com', $csv);
        $this->assertStringNotContainsString('parti@example.com', $csv);
        $this->assertStringNotContainsString('attente@example.com', $csv);
    }
}
