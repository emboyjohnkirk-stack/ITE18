<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class TutorSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('tutors')->insert([
            [
                'name' => 'Juan Dela Cruz',
                'email' => 'juan.tutor@example.com',
                'password' => Hash::make('Password123!'),
                'date_registered' => now()->subDays(10),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Maria Santos',
                'email' => 'maria.tutor@example.com',
                'password' => Hash::make('Password123!'),
                'date_registered' => now()->subDays(9),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Jose Rizal',
                'email' => 'jose.tutor@example.com',
                'password' => Hash::make('Password123!'),
                'date_registered' => now()->subDays(8),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Luz Navarro',
                'email' => 'luz.tutor@example.com',
                'password' => Hash::make('Password123!'),
                'date_registered' => now()->subDays(7),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Pedro Pascual',
                'email' => 'pedro.tutor@example.com',
                'password' => Hash::make('Password123!'),
                'date_registered' => now()->subDays(6),
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

