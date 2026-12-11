<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminContentTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::factory()->create();
    }

    public function test_les_pages_admin_s_affichent(): void
    {
        $admin = $this->admin();

        foreach (['admin.testimonials.index', 'admin.testimonials.create', 'admin.articles.index', 'admin.articles.create', 'admin.projects.create', 'admin.clients.index', 'admin.newsletter.index'] as $route) {
            $this->actingAs($admin)->get(route($route))->assertOk();
        }
    }

    public function test_crud_temoignage(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin)->post(route('admin.testimonials.store'), [
            'name' => 'Marie', 'role' => 'Gérante', 'content' => 'Super accompagnement.', 'rating' => 5, 'is_published' => '1',
        ])->assertRedirect(route('admin.testimonials.index'));

        $testimonial = Testimonial::firstOrFail();
        $this->assertTrue($testimonial->is_published);

        $this->actingAs($admin)->put(route('admin.testimonials.update', $testimonial), [
            'name' => 'Marie', 'content' => 'Texte modifié.',
        ])->assertRedirect();
        $this->assertFalse($testimonial->fresh()->is_published);
        $this->assertNull($testimonial->fresh()->rating);

        $this->actingAs($admin)->delete(route('admin.testimonials.destroy', $testimonial))->assertRedirect();
        $this->assertDatabaseCount('testimonials', 0);
    }

    public function test_creation_article_publie(): void
    {
        Storage::fake('public');

        $this->actingAs($this->admin())->post(route('admin.articles.store'), [
            'title'        => 'Notre nouvelle vidéo',
            'content'      => "## Intro\n\nUn texte.",
            'published_at' => now()->subHour()->setTimezone(config('agency.timezone'))->format('Y-m-d\TH:i'),
            'image'        => UploadedFile::fake()->image('a.jpg'),
        ])->assertRedirect(route('admin.articles.index'));

        $article = Article::firstOrFail();
        $this->assertSame('notre-nouvelle-video', $article->slug);
        $this->assertTrue($article->is_published);
        $this->get(route('articles.show', $article->slug))->assertOk()->assertSee('<h2>Intro</h2>', false);
    }

    public function test_projet_mis_en_avant_depuis_l_admin(): void
    {
        $this->actingAs($this->admin())->post(route('admin.projects.store'), [
            'title' => 'Projet vedette', 'category' => 'web', 'is_published' => '1', 'featured' => '1',
        ])->assertRedirect();

        $this->assertDatabaseHas('projects', ['title' => 'Projet vedette', 'featured' => true]);
    }

    public function test_logo_svg_refuse(): void
    {
        Storage::fake('public');
        $svg = UploadedFile::fake()->createWithContent('logo.svg', '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');

        $this->actingAs($this->admin())->post(route('admin.clients.store'), [
            'name' => 'Client', 'logo' => $svg,
        ])->assertSessionHasErrors('logo');

        $this->assertDatabaseCount('clients', 0);
    }
}
