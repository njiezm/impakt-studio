<?php

use App\Http\Controllers\Admin\ClientController as AdminClientController;
use App\Http\Controllers\Admin\ContactController as AdminContactController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\NewsletterController as AdminNewsletterController;
use App\Http\Controllers\Admin\ProjectController as AdminProjectController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\KitController;
use App\Http\Controllers\NewsletterController;
use App\Http\Controllers\PageController;
use App\Models\Project;
use Illuminate\Support\Facades\Route;

// Pages publiques
Route::get('/', [PageController::class, 'home'])->name('home');
Route::get('/services', [PageController::class, 'services'])->name('services');
Route::get('/portfolio', [PageController::class, 'portfolio'])->name('portfolio');
Route::get('/portfolio/{slug}', [PageController::class, 'projectShow'])->name('portfolio.show');
Route::get('/about', [PageController::class, 'about'])->name('about');
Route::get('/contact', [PageController::class, 'contact'])->name('contact');

// Kit de communication (charte graphique + supports téléchargeables)
Route::get('/kit/communication', [KitController::class, 'communication'])->name('kit.communication');

// Soumission du formulaire de contact (limité pour éviter le spam)
Route::post('/contact', [PageController::class, 'submitContact'])
    ->middleware('throttle:5,1')
    ->name('contact.submit');

// Newsletter
Route::post('/newsletter', [NewsletterController::class, 'subscribe'])
    ->middleware('throttle:5,1')
    ->name('newsletter.subscribe');
Route::get('/newsletter/desinscription/{subscriber}', [NewsletterController::class, 'unsubscribe'])
    ->middleware('signed')
    ->name('newsletter.unsubscribe');

// Pages légales
Route::get('/mentions-legales', [PageController::class, 'mentionsLegales'])->name('mentions-legales');
Route::get('/politique-confidentialite', [PageController::class, 'confidentialite'])->name('confidentialite');
Route::get('/conditions-generales-vente', [PageController::class, 'cgv'])->name('cgv');

// Sitemap XML
Route::get('/sitemap.xml', function () {
    $urls = collect([
        ['loc' => route('home'), 'priority' => '1.0'],
        ['loc' => route('services'), 'priority' => '0.9'],
        ['loc' => route('portfolio'), 'priority' => '0.9'],
        ['loc' => route('about'), 'priority' => '0.7'],
        ['loc' => route('contact'), 'priority' => '0.8'],
        ['loc' => route('mentions-legales'), 'priority' => '0.2'],
        ['loc' => route('confidentialite'), 'priority' => '0.2'],
        ['loc' => route('cgv'), 'priority' => '0.2'],
    ]);

    Project::published()->pluck('slug')->each(function ($slug) use ($urls) {
        $urls->push(['loc' => route('portfolio.show', $slug), 'priority' => '0.6']);
    });

    return response()
        ->view('sitemap', ['urls' => $urls])
        ->header('Content-Type', 'application/xml');
})->name('sitemap');

// Authentification back-office
Route::get('/admin/login', [LoginController::class, 'show'])->name('login');
Route::post('/admin/login', [LoginController::class, 'login'])
    ->middleware('throttle:10,1')
    ->name('login.attempt');
Route::post('/admin/logout', [LoginController::class, 'logout'])->name('admin.logout');

// Back-office (accès réservé aux comptes admin authentifiés)
Route::middleware('auth')->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    // Réalisations (CRUD complet)
    Route::get('/projects', [AdminProjectController::class, 'index'])->name('projects.index');
    Route::get('/projects/create', [AdminProjectController::class, 'create'])->name('projects.create');
    Route::post('/projects', [AdminProjectController::class, 'store'])->name('projects.store');
    Route::post('/projects/reorder', [AdminProjectController::class, 'reorder'])->name('projects.reorder');
    Route::get('/projects/{project}/edit', [AdminProjectController::class, 'edit'])->name('projects.edit');
    Route::put('/projects/{project}', [AdminProjectController::class, 'update'])->name('projects.update');
    Route::delete('/projects/{project}', [AdminProjectController::class, 'destroy'])->name('projects.destroy');

    // Clients / logos
    Route::get('/clients', [AdminClientController::class, 'index'])->name('clients.index');
    Route::post('/clients', [AdminClientController::class, 'store'])->name('clients.store');
    Route::delete('/clients/{client}', [AdminClientController::class, 'destroy'])->name('clients.destroy');

    // Messages de contact
    Route::get('/contacts', [AdminContactController::class, 'index'])->name('contacts.index');
    Route::get('/contacts/{contact}', [AdminContactController::class, 'show'])->name('contacts.show');
    Route::delete('/contacts/{contact}', [AdminContactController::class, 'destroy'])->name('contacts.destroy');

    // Newsletter
    Route::get('/newsletter', [AdminNewsletterController::class, 'index'])->name('newsletter.index');
    Route::get('/newsletter/export', [AdminNewsletterController::class, 'export'])->name('newsletter.export');
    Route::post('/newsletter/{subscriber}/unsubscribe', [AdminNewsletterController::class, 'unsubscribe'])->name('newsletter.unsubscribe');
    Route::post('/newsletter/{subscriber}/resubscribe', [AdminNewsletterController::class, 'resubscribe'])->name('newsletter.resubscribe');
    Route::delete('/newsletter/{subscriber}', [AdminNewsletterController::class, 'destroy'])->name('newsletter.destroy');
});
