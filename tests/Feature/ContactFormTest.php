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

        // Les e-mails partent en file d'attente (queue)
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

    public function test_la_case_newsletter_demande_une_confirmation(): void
    {
        Mail::fake();

        $this->post(route('contact.submit'), $this->validData(['newsletter' => '1']));

        // Double opt-in : enregistré mais pas encore confirmé
        $this->assertDatabaseHas('newsletter_subscribers', ['email' => 'jean@example.com', 'confirmed_at' => null]);
        Mail::assertSent(\App\Mail\NewsletterConfirmMail::class);
    }

    public function test_budget_et_delai_facultatifs_sont_enregistres(): void
    {
        Mail::fake();

        $this->post(route('contact.submit'), $this->validData([
            'project_type' => 'social',
            'budget'       => '1000-3000',
            'deadline'     => '1-3-mois',
        ]))->assertSessionHasNoErrors();

        $this->assertDatabaseHas('contacts', [
            'email'        => 'jean@example.com',
            'project_type' => 'social',
            'budget'       => '1000-3000',
            'deadline'     => '1-3-mois',
        ]);
    }

    public function test_budget_invalide_rejete(): void
    {
        $this->post(route('contact.submit'), $this->validData(['budget' => 'un-million']))
            ->assertSessionHasErrors('budget');

        $this->assertDatabaseCount('contacts', 0);
    }

    public function test_tous_les_types_de_prestation_sont_acceptes(): void
    {
        Mail::fake();
        // Plus de 5 envois : on neutralise la limite anti-spam pour ce test
        $this->withoutMiddleware(\Illuminate\Routing\Middleware\ThrottleRequests::class);

        foreach (array_keys(Contact::PROJECT_TYPES) as $type) {
            $this->post(route('contact.submit'), $this->validData(['project_type' => $type]))
                ->assertSessionHasNoErrors();
        }

        $this->assertDatabaseCount('contacts', count(Contact::PROJECT_TYPES));
    }

    public function test_le_type_est_preselectionne_depuis_le_lien(): void
    {
        $this->get(route('contact', ['type' => 'video']))
            ->assertOk()
            ->assertSee('<option value="video" selected>', false);
    }

    public function test_type_de_projet_invalide_rejete(): void
    {
        $response = $this->post(route('contact.submit'), $this->validData(['project_type' => 'piratage']));

        $response->assertSessionHasErrors('project_type');
    }
}
