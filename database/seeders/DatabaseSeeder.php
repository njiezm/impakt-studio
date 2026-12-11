<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Comptes admin : identifiants lus depuis le .env
        $this->call(AdminSeeder::class);

        // Projets de démonstration (fictifs) : uniquement en local, jamais en production
        if (app()->environment('local')) {
            $this->call(ProjectSeeder::class);
        }
    }
}
