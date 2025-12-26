<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('services', function (Blueprint $table) {
            if (!Schema::hasColumn('services', 'subject')) {
                $table->string('subject')->nullable()->after('service_name');
            }
            if (!Schema::hasColumn('services', 'status')) {
                $table->string('status')->default('active')->after('availability');
            }
            if (!Schema::hasColumn('services', 'tags')) {
                $table->json('tags')->nullable()->after('status');
            }
            if (!Schema::hasColumn('services', 'duration')) {
                $table->unsignedInteger('duration')->default(60)->after('rate');
            }
            if (!Schema::hasColumn('services', 'what_youll_learn')) {
                $table->json('what_youll_learn')->nullable()->after('duration');
            }
            if (!Schema::hasColumn('services', 'requirements')) {
                $table->json('requirements')->nullable()->after('what_youll_learn');
            }
        });

        Schema::table('tutoring_sessions', function (Blueprint $table) {
            // Avoid change() to prevent doctrine/dbal requirement; assume base create migration sets desired defaults.
            if (!Schema::hasColumn('tutoring_sessions', 'duration')) {
                $table->unsignedInteger('duration')->default(60)->after('session_date');
            }
            if (!Schema::hasColumn('tutoring_sessions', 'location')) {
                $table->string('location')->nullable()->after('duration');
            }
            if (!Schema::hasColumn('tutoring_sessions', 'notes')) {
                $table->text('notes')->nullable()->after('location');
            }
            if (!Schema::hasColumn('tutoring_sessions', 'start_time')) {
                $table->string('start_time')->nullable()->after('notes');
            }
            if (!Schema::hasColumn('tutoring_sessions', 'end_time')) {
                $table->string('end_time')->nullable()->after('start_time');
            }
            if (!Schema::hasColumn('tutoring_sessions', 'cancelled_by')) {
                $table->string('cancelled_by')->nullable()->after('status');
            }
            if (!Schema::hasColumn('tutoring_sessions', 'cancellation_reason')) {
                $table->text('cancellation_reason')->nullable()->after('cancelled_by');
            }
        });
    }

    public function down(): void
    {
        Schema::table('services', function (Blueprint $table) {
            $table->dropColumn([
                'subject',
                'status',
                'tags',
                'duration',
                'what_youll_learn',
                'requirements',
            ]);
        });

        Schema::table('tutoring_sessions', function (Blueprint $table) {
            $table->dropColumn([
                'duration',
                'location',
                'notes',
                'start_time',
                'end_time',
                'cancelled_by',
                'cancellation_reason',
            ]);
        });
    }
};

