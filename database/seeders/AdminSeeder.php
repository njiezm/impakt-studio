<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $admins = [
            ['name' => "Jie'n ZAMON", 'email' => 'njiezamon10@gmail.com',       'password' => 'OHYnR4LyMJUdAUEL'],
            ['name' => 'IMPAKT STUDIO', 'email' => 'impakt.studio.mq@gmail.com', 'password' => 'MZrqzJZSok65k2zr'],
        ];

        foreach ($admins as $admin) {
            User::updateOrCreate(
                ['email' => $admin['email']],
                [
                    'name'     => $admin['name'],
                    'password' => Hash::make($admin['password']),
                ]
            );
        }
    }
}
