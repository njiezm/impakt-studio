<?php

namespace App\Providers;

use App\Models\Article;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Pagination\Paginator;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\View;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Le site utilise Bootstrap : on aligne la pagination dessus.
        Paginator::useBootstrapFive();

        // Inscription newsletter : 5 essais par minute et par IP,
        // et 3 envois par heure pour une même adresse (évite de spammer un tiers).
        RateLimiter::for('newsletter', function (Request $request) {
            return [
                Limit::perMinute(5)->by('ip:'.$request->ip()),
                Limit::perHour(3)->by('email:'.mb_strtolower((string) $request->input('email'))),
            ];
        });

        // Lien « Actualités » du menu et du pied de page : affiché seulement
        // s'il existe au moins un article publié (requête faite une seule fois).
        View::composer(['partials.navbar', 'partials.footer'], function ($view) {
            $attributes = request()->attributes; // mémorisé le temps de la requête
            if (! $attributes->has('hasArticles')) {
                try {
                    $has = Schema::hasTable('articles') && Article::published()->exists();
                } catch (\Throwable) {
                    $has = false; // base indisponible (ex. page d'erreur 500) : on masque le lien
                }
                $attributes->set('hasArticles', $has);
            }
            $view->with('hasArticles', $attributes->get('hasArticles'));
        });
    }
}
