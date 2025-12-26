<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // If a framework sessions table exists (with no session_id), drop and recreate our domain sessions table
        if (Schema::hasTable('sessions') && !Schema::hasColumn('sessions', 'session_id')) {
            Schema::drop('sessions');

            Schema::create('sessions', function (Blueprint $table) {
                $table->id('session_id');
                $table->foreignId('student_id')->constrained('students', 'student_id')->cascadeOnDelete();
                $table->foreignId('tutor_id')->constrained('tutors', 'tutor_id')->cascadeOnDelete();
                $table->foreignId('service_id')->constrained('services', 'service_id')->cascadeOnDelete();
                $table->foreignId('payment_id')->constrained('payments', 'payment_id')->cascadeOnDelete();
                $table->timestamp('session_date');
                $table->string('status')->default('scheduled');
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        // No-op: we won't try to restore a previously dropped framework sessions table here
    }
};
