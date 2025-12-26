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
        $this->call([
            TutorSeeder::class,
            StudentSeeder::class,
            ServiceSeeder::class,
            PaymentSeeder::class,
            SessionSeeder::class,
            FeedbackSeeder::class,
            NotificationSeeder::class,
        ]);
    }
}
