<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    /**
     * Projets de DÉMONSTRATION (config/projects.php) : clients et contenus fictifs.
     *
     * Ils ne sont semés qu'en environnement local (ou hors production si
     * SEED_DEMO_PROJECTS=true). En PRODUCTION, ce seeder ne fait jamais rien, quel
     * que soit le .env : les vraies réalisations se saisissent dans le back-office.
     * Ce seeder ne supprime jamais de données existantes.
     */
    public function run(): void
    {
        if (app()->isProduction()) {
            $this->command?->info('ProjectSeeder ignoré : jamais exécuté en production.');

            return;
        }

        $enabled = filter_var(env('SEED_DEMO_PROJECTS', app()->environment('local')), FILTER_VALIDATE_BOOLEAN);

        if (! $enabled) {
            $this->command?->info('ProjectSeeder ignoré : projets de démonstration désactivés hors environnement local.');

            return;
        }

        $projects = config('projects', []);

        foreach (array_values($projects) as $index => $p) {
            Project::updateOrCreate(
                ['slug' => $p['slug']],
                [
                    'title'        => $p['title'],
                    'category'     => $p['category'],
                    'excerpt'      => $p['excerpt'] ?? null,
                    'client'       => $p['client'] ?? null,
                    'year'         => $p['date'] ?? null,
                    'description'  => $p['description'] ?? null,
                    'services'     => $p['services'] ?? [],
                    'result'       => $p['result'] ?? null,
                    'is_published' => true,
                    'sort_order'   => $index,
                ]
            );
        }
    }
}
