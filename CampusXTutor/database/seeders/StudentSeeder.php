<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class StudentSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('students')->insert([
            [
                'name' => 'Ana Cruz',
                'email' => 'ana.student@example.com',
                'password' => Hash::make('Password123!'),
                'date_registered' => now()->subDays(5),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Benjie Ramos',
                'email' => 'benjie.student@example.com',
                'password' => Hash::make('Password123!'),
                'date_registered' => now()->subDays(4),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Carla Bautista',
                'email' => 'carla.student@example.com',
                'password' => Hash::make('Password123!'),
                'date_registered' => now()->subDays(3),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Diego Mendoza',
                'email' => 'diego.student@example.com',
                'password' => Hash::make('Password123!'),
                'date_registered' => now()->subDays(2),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Ella Reyes',
                'email' => 'ella.student@example.com',
                'password' => Hash::make('Password123!'),
                'date_registered' => now()->subDay(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

