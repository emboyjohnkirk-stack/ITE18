<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SessionSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('tutoring_sessions')->insert([
            [
                'student_id' => 1,
                'tutor_id' => 1,
                'service_id' => 1,
                'payment_id' => 1,
                'session_date' => now()->addDay(),
                'status' => 'scheduled',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 2,
                'tutor_id' => 2,
                'service_id' => 2,
                'payment_id' => 2,
                'session_date' => now()->addDays(2),
                'status' => 'scheduled',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 3,
                'tutor_id' => 3,
                'service_id' => 3,
                'payment_id' => 3,
                'session_date' => now()->addDays(3),
                'status' => 'pending',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 4,
                'tutor_id' => 4,
                'service_id' => 4,
                'payment_id' => 4,
                'session_date' => now()->addDays(4),
                'status' => 'confirmed',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 5,
                'tutor_id' => 5,
                'service_id' => 5,
                'payment_id' => 5,
                'session_date' => now()->addDays(5),
                'status' => 'completed',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

