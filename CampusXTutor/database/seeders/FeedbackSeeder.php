<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class FeedbackSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('feedback')->insert([
            [
                'session_id' => 1,
                'rating' => 5,
                'comments' => 'Magaling magturo, klaro ang examples.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'session_id' => 2,
                'rating' => 4,
                'comments' => 'Helpful tips for writing.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'session_id' => 5,
                'rating' => 5,
                'comments' => 'Boosted my confidence sa public speaking.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

