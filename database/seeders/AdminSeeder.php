<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Comptes du back-office.
     *
     * Les identifiants ne sont JAMAIS écrits dans le code (le dépôt est public) :
     * ils sont lus depuis le .env (ADMIN1_NAME / ADMIN1_EMAIL / ADMIN1_PASSWORD,
     * ADMIN2_…). Un compte dont l'e-mail ou le mot de passe est vide est ignoré.
     */
    public function run(): void
    {
        foreach ([1, 2, 3] as $n) {
            $email = trim((string) env("ADMIN{$n}_EMAIL", ''));
            $password = (string) env("ADMIN{$n}_PASSWORD", '');

            if ($email === '' || $password === '') {
                continue;
            }

            User::updateOrCreate(
                ['email' => $email],
                [
                    'name'     => env("ADMIN{$n}_NAME") ?: $email,
                    'password' => Hash::make($password),
                ]
            );
        }
    }
}
