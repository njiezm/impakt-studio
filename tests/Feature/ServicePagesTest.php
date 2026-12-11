<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\Project;
use App\Models\Testimonial;
use App\Support\Agency;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ServicePagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_chaque_prestation_a_sa_page(): void
    {
        foreach (Agency::prestationPages() as $slug => $prestation) {
            $this->get(route('services.show', $slug))
                ->assertOk()
                ->assertSee($prestation['title'])
                ->assertSee('"@type":"FAQPage"', false)
                ->assertSee('"@type":"Service"', false)
                // CTA devis avec le type de prestation pré-sélectionné
                ->assertSee(route('contact', ['type' => $prestation['contact_type']]), false);
        }
    }

    public function test_prestation_inconnue_renvoie_404(): void
    {
        $this->get(route('services.show', 'prestation-bidon'))->assertNotFound();
    }

    public function test_le_prix_n_est_affiche_que_s_il_est_renseigne(): void
    {
        $this->get(route('services.show', 'branding-identite'))->assertDontSee('À partir de');

        config(['prestations.branding-identite.price_from' => 490]);

        $this->get(route('services.show', 'branding-identite'))->assertSee('À partir de');
    }

    public function test_la_page_services_n_a_plus_de_lien_vide(): void
    {
        $this->get(route('services'))
            ->assertOk()
            ->assertDontSee('href="#"', false)
            ->assertSee(route('services.show', 'social-media'), false);
    }

    public function test_les_projets_lies_s_affichent_sur_la_prestation(): void
    {
        Project::create(['title' => 'Clip test', 'category' => 'video', 'is_published' => true]);

        $this->get(route('services.show', 'production-video'))->assertSee('Clip test');
    }

    public function test_accueil_sans_projet_ni_temoignage(): void
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertDontSee('Ce que disent nos')
            ->assertDontSee('Ils nous ont fait confiance')
            ->assertDontSee('id="home-projects"', false)
            ->assertDontSee('Clients satisfaits');
    }

    public function test_accueil_affiche_les_projets_recents_a_defaut_de_selection(): void
    {
        Project::create(['title' => 'Projet récent', 'category' => 'web', 'is_published' => true]);

        $this->get(route('home'))->assertSee('Nos dernières')->assertSee('Projet récent');
    }

    public function test_accueil_privilegie_les_projets_mis_en_avant(): void
    {
        Project::create(['title' => 'Projet ordinaire', 'category' => 'web', 'is_published' => true]);
        Project::create(['title' => 'Projet vedette', 'category' => 'web', 'is_published' => true, 'featured' => true]);

        $this->get(route('home'))
            ->assertSee('à la une', false)
            ->assertSee('Projet vedette')
            ->assertDontSee('Projet ordinaire');
    }

    public function test_seuls_les_temoignages_publies_apparaissent(): void
    {
        Testimonial::create(['name' => 'Cliente Publiée', 'content' => 'Très bon travail.', 'is_published' => true]);
        Testimonial::create(['name' => 'Brouillon Caché', 'content' => 'Pas encore validé.', 'is_published' => false]);

        $this->get(route('home'))
            ->assertSee('Cliente Publiée')
            ->assertDontSee('Brouillon Caché');
    }

    public function test_projet_sans_image_utilise_le_visuel_local(): void
    {
        $project = Project::create(['title' => 'Sans visuel', 'category' => 'web', 'is_published' => true]);

        $this->assertStringContainsString('images/placeholder-projet.svg', $project->image);
        $this->get(route('portfolio.show', $project->slug))
            ->assertOk()
            ->assertDontSee('picsum')
            ->assertSee('"@type":"CreativeWork"', false);
    }

    public function test_actualites_publiees_et_lien_du_menu(): void
    {
        $this->get(route('home'))->assertDontSee(route('articles.index'), false);

        Article::create(['title' => 'Premier article', 'content' => "Bonjour\n\n<script>alert(1)</script>", 'published_at' => now()->subDay()]);
        Article::create(['title' => 'Article brouillon', 'content' => 'Pas publié']);

        $this->get(route('home'))->assertSee(route('articles.index'), false);
        $this->get(route('articles.index'))->assertSee('Premier article')->assertDontSee('Article brouillon');
        $this->get(route('articles.show', 'premier-article'))
            ->assertOk()
            ->assertSee('"@type":"Article"', false)
            ->assertDontSee('<script>alert(1)</script>', false);
        $this->get(route('articles.show', 'article-brouillon'))->assertNotFound();
        $this->get(route('sitemap'))->assertSee(route('articles.show', 'premier-article'), false);
    }

    public function test_en_tetes_de_securite(): void
    {
        $this->get(route('home'))
            ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
            ->assertHeaderMissing('Strict-Transport-Security');
    }

    public function test_sitemap_et_robots(): void
    {
        $this->get(route('sitemap'))->assertOk()->assertSee('<lastmod>', false)->assertSee(route('services.show', 'communication'), false);
        $this->get(route('robots'))->assertOk()->assertSee('Sitemap: '.route('sitemap'));
    }
}
