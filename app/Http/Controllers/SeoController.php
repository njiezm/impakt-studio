<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Project;
use App\Support\Agency;
use Carbon\Carbon;

class SeoController extends Controller
{
    /** Sitemap XML : pages fixes, prestations, réalisations et actualités publiées. */
    public function sitemap()
    {
        $content = Carbon::parse(config('agency.content_updated_at'))->toDateString();
        $legal = Carbon::parse(config('agency.legal.updated_at'))->toDateString();

        $urls = collect([
            ['loc' => route('home'), 'priority' => '1.0', 'lastmod' => $content],
            ['loc' => route('services'), 'priority' => '0.9', 'lastmod' => $content],
            ['loc' => route('portfolio'), 'priority' => '0.9', 'lastmod' => $content],
            ['loc' => route('about'), 'priority' => '0.7', 'lastmod' => $content],
            ['loc' => route('contact'), 'priority' => '0.8', 'lastmod' => $content],
        ]);

        foreach (array_keys(Agency::prestationPages()) as $slug) {
            $urls->push(['loc' => route('services.show', $slug), 'priority' => '0.8', 'lastmod' => $content]);
        }

        Project::published()->get(['slug', 'updated_at'])->each(function ($p) use ($urls) {
            $urls->push(['loc' => route('portfolio.show', $p->slug), 'priority' => '0.6', 'lastmod' => optional($p->updated_at)->toDateString()]);
        });

        $articles = Article::published()->orderByDesc('published_at')->get(['slug', 'published_at', 'updated_at']);
        if ($articles->isNotEmpty()) {
            $urls->push(['loc' => route('articles.index'), 'priority' => '0.6', 'lastmod' => $articles->max('updated_at')->toDateString()]);
            $articles->each(function ($a) use ($urls) {
                $urls->push(['loc' => route('articles.show', $a->slug), 'priority' => '0.5', 'lastmod' => optional($a->updated_at)->toDateString()]);
            });
        }

        foreach (['mentions-legales', 'confidentialite', 'cgv'] as $route) {
            $urls->push(['loc' => route($route), 'priority' => '0.2', 'lastmod' => $legal]);
        }

        return response()
            ->view('sitemap', ['urls' => $urls])
            ->header('Content-Type', 'application/xml');
    }

    /** robots.txt avec l'adresse absolue du sitemap (dépend de APP_URL). */
    public function robots()
    {
        $lines = [
            'User-agent: *',
            'Disallow: /admin',
            '',
            'Sitemap: '.route('sitemap'),
        ];

        return response(implode("\n", $lines)."\n", 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
    }
}
