<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\FeedbackController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\SessionController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\StudentDashboardController;
use App\Http\Controllers\TutorController;
use App\Http\Controllers\TutorDashboardController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    // Dashboard routes - database-driven dashboards
    Route::prefix('student/dashboard')->group(function () {
        Route::get('/', [StudentDashboardController::class, 'index']);
        Route::get('/services', [StudentDashboardController::class, 'getAvailableServices']);
        Route::get('/sessions', [StudentDashboardController::class, 'getSessions']);
    });

    Route::prefix('tutor/dashboard')->group(function () {
        Route::get('/', [TutorDashboardController::class, 'index']);
        Route::get('/services', [TutorDashboardController::class, 'getServices']);
        Route::get('/sessions', [TutorDashboardController::class, 'getSessions']);
    });

    // Resource routes
    Route::apiResource('tutors', TutorController::class);
    Route::apiResource('students', StudentController::class);
    Route::apiResource('services', ServiceController::class);
    Route::apiResource('sessions', SessionController::class);
    Route::apiResource('feedback', FeedbackController::class);
    Route::apiResource('notifications', NotificationController::class);
    Route::apiResource('payments', PaymentController::class);

    // Reports and search
    Route::get('/reports', [ReportController::class, 'index']);
    Route::get('/reports/{tutorId}', [ReportController::class, 'show']);
    Route::get('/search', [SearchController::class, 'index']);
});

