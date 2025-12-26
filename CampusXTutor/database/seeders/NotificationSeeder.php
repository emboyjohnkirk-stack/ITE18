<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class NotificationSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('notifications')->insert([
            [
                'student_id' => 1,
                'tutor_id' => 1,
                'message' => 'Your math session is scheduled tomorrow.',
                'is_read' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 2,
                'tutor_id' => 2,
                'message' => 'Payment received for English Writing.',
                'is_read' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 3,
                'tutor_id' => 3,
                'message' => 'Please confirm your Science session schedule.',
                'is_read' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 4,
                'tutor_id' => 4,
                'message' => 'Session confirmed for Programming Basics.',
                'is_read' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 5,
                'tutor_id' => 5,
                'message' => 'Thank you for attending Public Speaking session.',
                'is_read' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

