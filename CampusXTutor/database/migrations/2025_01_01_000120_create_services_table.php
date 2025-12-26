<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id('service_id');
            $table->foreignId('tutor_id')->constrained('tutors', 'tutor_id')->cascadeOnDelete();
            $table->string('service_name');
            $table->string('subject')->nullable();
            $table->text('description')->nullable();
            $table->string('availability')->default('available');
            $table->string('status')->default('active');
            $table->json('tags')->nullable();
            $table->decimal('rate', 10, 2);
            $table->unsignedInteger('duration')->default(60);
            $table->json('what_youll_learn')->nullable();
            $table->json('requirements')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};

