<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PaymentSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('payments')->insert([
            [
                'student_id' => 1,
                'tutor_id' => 1,
                'amount' => 800.00,
                'payment_method' => 'gcash',
                'payment_status' => 'paid',
                'payment_date' => now()->subDays(3),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 2,
                'tutor_id' => 2,
                'amount' => 650.00,
                'payment_method' => 'paypal',
                'payment_status' => 'paid',
                'payment_date' => now()->subDays(2),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 3,
                'tutor_id' => 3,
                'amount' => 900.00,
                'payment_method' => 'credit_card',
                'payment_status' => 'pending',
                'payment_date' => now()->subDay(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 4,
                'tutor_id' => 4,
                'amount' => 1000.00,
                'payment_method' => 'gcash',
                'payment_status' => 'paid',
                'payment_date' => now()->subHours(12),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'student_id' => 5,
                'tutor_id' => 5,
                'amount' => 700.00,
                'payment_method' => 'bank_transfer',
                'payment_status' => 'paid',
                'payment_date' => now()->subHours(6),
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

