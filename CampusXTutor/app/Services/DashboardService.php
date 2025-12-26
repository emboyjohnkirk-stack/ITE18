<?php

namespace App\Services;

use App\Models\Student;
use App\Models\Tutor;
use App\Models\Session;
use App\Models\Service;
use App\Models\Payment;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

/**
 * DashboardService provides aggregated data for student and tutor dashboards
 * All data is fetched directly from the database with proper relationships
 */
class DashboardService
{
    /**
     * Get student dashboard data
     * Returns all available services, student's sessions, and related information
     * 
     * @param Student $student
     * @return array
     */
    public function getStudentDashboardData(Student $student): array
    {
        // Get all available services with tutor information
        $availableServices = Service::where('status', 'active')
            ->where('availability', 'available')
            ->with(['tutor'])
            ->orderBy('created_at', 'desc')
            ->get();

        // Get all sessions for this student with full relationships
        $sessions = Session::where('student_id', $student->student_id)
            ->with(['tutor', 'service', 'payment', 'feedback'])
            ->orderBy('session_date', 'desc')
            ->get();

        // Group sessions by status
        $sessionsByStatus = [
            'pending' => $sessions->where('status', 'pending')->values(),
            'approved' => $sessions->where('status', 'approved')->values(),
            'completed' => $sessions->where('status', 'completed')->values(),
            'cancelled' => $sessions->where('status', 'cancelled')->values(),
        ];

        // Get upcoming sessions (approved or pending, future dates)
        $upcomingSessions = $sessions->filter(function ($session) {
            return in_array($session->status, ['pending', 'approved']) 
                && Carbon::parse($session->session_date)->isFuture();
        })->sortBy('session_date')->values();

        // Get payment history
        $payments = Payment::where('student_id', $student->student_id)
            ->with(['tutor', 'session'])
            ->orderBy('payment_date', 'desc')
            ->get();

        // Calculate statistics
        $stats = [
            'total_sessions' => $sessions->count(),
            'upcoming_sessions' => $upcomingSessions->count(),
            'completed_sessions' => $sessions->where('status', 'completed')->count(),
            'total_spent' => $payments->where('payment_status', 'completed')->sum('amount'),
        ];

        return [
            'student' => $student,
            'available_services' => $availableServices,
            'sessions' => $sessions,
            'sessions_by_status' => $sessionsByStatus,
            'upcoming_sessions' => $upcomingSessions,
            'payments' => $payments,
            'statistics' => $stats,
        ];
    }

    /**
     * Get tutor dashboard data
     * Returns tutor's services, all sessions booked under their services, and statistics
     * 
     * @param Tutor $tutor
     * @return array
     */
    public function getTutorDashboardData(Tutor $tutor): array
    {
        // Get all services for this tutor
        $services = Service::where('tutor_id', $tutor->tutor_id)
            ->withCount('sessions')
            ->orderBy('created_at', 'desc')
            ->get();

        // Get all sessions for this tutor (via services or direct tutor relationship)
        $sessions = Session::where('tutor_id', $tutor->tutor_id)
            ->with(['student', 'service', 'payment', 'feedback'])
            ->orderBy('session_date', 'desc')
            ->get();

        // Group sessions by status
        $sessionsByStatus = [
            'pending' => $sessions->where('status', 'pending')->values(),
            'approved' => $sessions->where('status', 'approved')->values(),
            'completed' => $sessions->where('status', 'completed')->values(),
            'cancelled' => $sessions->where('status', 'cancelled')->values(),
        ];

        // Get upcoming sessions (approved or pending, future dates)
        $upcomingSessions = $sessions->filter(function ($session) {
            return in_array($session->status, ['pending', 'approved']) 
                && Carbon::parse($session->session_date)->isFuture();
        })->sortBy('session_date')->values();

        // Get completed sessions with feedback
        $completedSessions = $sessions->where('status', 'completed');

        // Get payments for completed sessions
        $payments = Payment::where('tutor_id', $tutor->tutor_id)
            ->where('payment_status', 'completed')
            ->with(['student', 'session'])
            ->orderBy('payment_date', 'desc')
            ->get();

        // Calculate earnings
        $totalEarnings = $payments->sum('amount');

        // Get feedback for completed sessions (join with tutoring_sessions)
        $feedback = DB::table('feedback')
            ->join('tutoring_sessions', 'feedback.session_id', '=', 'tutoring_sessions.session_id')
            ->where('tutoring_sessions.tutor_id', $tutor->tutor_id)
            ->where('tutoring_sessions.status', 'completed')
            ->select('feedback.*')
            ->orderBy('feedback.created_at', 'desc')
            ->get();

        // Calculate average rating
        $averageRating = $feedback->count() > 0 
            ? round($feedback->avg('rating'), 1) 
            : 0.0;

        // Get unique students count
        $uniqueStudents = $sessions->pluck('student_id')->unique()->count();

        // Calculate statistics
        $stats = [
            'total_services' => $services->count(),
            'active_services' => $services->where('status', 'active')->count(),
            'total_sessions' => $sessions->count(),
            'upcoming_sessions' => $upcomingSessions->count(),
            'completed_sessions' => $completedSessions->count(),
            'total_earnings' => $totalEarnings,
            'average_rating' => $averageRating,
            'total_students' => $uniqueStudents,
        ];

        return [
            'tutor' => $tutor,
            'services' => $services,
            'sessions' => $sessions,
            'sessions_by_status' => $sessionsByStatus,
            'upcoming_sessions' => $upcomingSessions,
            'completed_sessions' => $completedSessions,
            'payments' => $payments,
            'feedback' => $feedback,
            'statistics' => $stats,
        ];
    }
}

