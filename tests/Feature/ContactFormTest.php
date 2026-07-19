<?php

namespace Tests\Feature;

use App\Mail\ContactConfirmationMail;
use App\Mail\ContactFormMail;
use App\Models\Contact;
use App\Models\NewsletterSubscriber;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class ContactFormTest extends TestCase
{
    use RefreshDatabase;

    private function validData(array $overrides = []): array
    {
        return array_merge([
            'name'         => 'Jean Test',
            'email'        => 'jean@example.com',
            'phone'        => '0696000000',
            'company'      => 'Test SARL',
            'project_type' => 'web',
            'message'      => 'Bonjour, je souhaite un site vitrine pour mon activité.',
            'consent'      => '1',
        ], $overrides);
    }

    public function test_le_formulaire_valide_enregistre_le_lead_et_envoie_les_emails(): void
    {
        Mail::fake();

        $response = $this->post(route('contact.submit'), $this->validData());

        $response->assertRedirect(route('contact'));
        $response->assertSessionHas('success');

        $this->assertDatabaseHas('contacts', [
            'email'        => 'jean@example.com',
            'project_type' => 'web',
        ]);

        Mail::assertSent(ContactFormMail::class);
        Mail::assertSent(ContactConfirmationMail::class);
    }

    public function test_le_consentement_rgpd_est_obligatoire(): void
    {
        $response = $this->post(route('contact.submit'), $this->validData(['consent' => null]));

        $response->assertSessionHasErrors('consent');
        $this->assertDatabaseCount('contacts', 0);
    }

    public function test_le_honeypot_bloque_les_bots(): void
    {
        $response = $this->post(route('contact.submit'), $this->validData(['website' => 'http://spam.test']));

        $response->assertSessionHasErrors('website');
        $this->assertDatabaseCount('contacts', 0);
    }

    public function test_la_case_newsletter_inscrit_l_abonne(): void
    {
        Mail::fake();

        $this->post(route('contact.submit'), $this->validData(['newsletter' => '1']));

        $this->assertDatabaseHas('newsletter_subscribers', ['email' => 'jean@example.com']);
    }

    public function test_type_de_projet_invalide_rejete(): void
    {
        $response = $this->post(route('contact.submit'), $this->validData(['project_type' => 'piratage']));

        $response->assertSessionHasErrors('project_type');
    }
}
