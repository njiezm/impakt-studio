<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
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
