<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class PagesTest extends TestCase
{
    use RefreshDatabase;

    public static function publicRoutes(): array
    {
        return [
            ['home'], ['services'], ['portfolio'], ['about'], ['contact'],
            ['mentions-legales'], ['confidentialite'], ['cgv'], ['sitemap'],
            ['kit.communication'],
        ];
    }

    #[DataProvider('publicRoutes')]
    public function test_les_pages_publiques_repondent_200(string $route): void
    {
        $this->get(route($route))->assertOk();
    }

    public function test_page_projet_existante(): void
    {
        \App\Models\Project::create([
            'title' => 'Projet Démo', 'slug' => 'projet-demo', 'category' => 'web',
            'excerpt' => 'Démo', 'description' => 'Une démo.', 'is_published' => true,
        ]);

        $this->get(route('portfolio.show', 'projet-demo'))->assertOk();
    }

    public function test_page_projet_inexistante_renvoie_404(): void
    {
        $this->get(route('portfolio.show', 'projet-bidon'))->assertNotFound();
    }

    public function test_la_newsletter_du_footer_fonctionne(): void
    {
        $this->post(route('newsletter.subscribe'), ['email' => 'abo@example.com'])
            ->assertRedirect();

        $this->assertDatabaseHas('newsletter_subscribers', ['email' => 'abo@example.com']);
    }

    public function test_admin_redirige_les_invites_vers_le_login(): void
    {
        $this->get(route('admin.dashboard'))->assertRedirect(route('login'));
    }

    public function test_admin_accessible_une_fois_connecte(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->get(route('admin.dashboard'))->assertOk();
    }

    public function test_un_admin_peut_creer_un_projet(): void
    {
        Storage::fake('public');
        $user = User::factory()->create();

        $this->actingAs($user)->post(route('admin.projects.store'), [
            'title'        => 'Nouveau Projet Test',
            'category'     => 'web',
            'excerpt'      => 'Un super projet',
            'client'       => 'ACME',
            'year'         => '2026',
            'description'  => 'Description du projet.',
            'services'     => "Design\nDéveloppement",
            'is_published' => '1',
            'image'        => UploadedFile::fake()->image('projet.jpg'),
        ])->assertRedirect(route('admin.projects.index'));

        $this->assertDatabaseHas('projects', [
            'title'    => 'Nouveau Projet Test',
            'slug'     => 'nouveau-projet-test',
            'category' => 'web',
        ]);
    }
}
