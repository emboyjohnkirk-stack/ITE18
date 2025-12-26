<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('services')->insert([
            [
                'tutor_id' => 1,
                'service_name' => 'Math Tutoring',
                'description' => 'Algebra and calculus review',
                'availability' => 'Weeknights',
                'rate' => 800.00,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'tutor_id' => 2,
                'service_name' => 'English Writing',
                'description' => 'Essay coaching and grammar',
                'availability' => 'Weekends',
                'rate' => 650.00,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'tutor_id' => 3,
                'service_name' => 'Science Coaching',
                'description' => 'Physics and chemistry fundamentals',
                'availability' => 'Afternoons',
                'rate' => 900.00,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'tutor_id' => 4,
                'service_name' => 'Programming Basics',
                'description' => 'Intro to PHP and Laravel',
                'availability' => 'Flexible',
                'rate' => 1000.00,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'tutor_id' => 5,
                'service_name' => 'Public Speaking',
                'description' => 'Presentation and confidence building',
                'availability' => 'Evenings',
                'rate' => 700.00,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

