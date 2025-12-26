<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Services\DashboardService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

/**
 * StudentDashboardController provides database-driven data for student dashboard
 * All data is fetched from the database with proper relationships
 */
class StudentDashboardController extends Controller
{
    protected DashboardService $dashboardService;

    public function __construct(DashboardService $dashboardService)
    {
        $this->dashboardService = $dashboardService;
    }

    /**
     * Get complete student dashboard data
     * Returns all available services, student's sessions, payments, and statistics
     * 
     * GET /api/student/dashboard
     */
    public function index(Request $request)
    {
        // Get authenticated student
        $user = $request->user();
        
        if (!$user instanceof Student) {
            return response()->json([
                'message' => 'Unauthorized. Student access required.'
            ], 403);
        }

        // Fetch all dashboard data from database
        $dashboardData = $this->dashboardService->getStudentDashboardData($user);

        return response()->json([
            'success' => true,
            'data' => $dashboardData,
        ]);
    }

    /**
     * Get available services for booking
     * 
     * GET /api/student/dashboard/services
     */
    public function getAvailableServices(Request $request)
    {
        $user = $request->user();
        
        if (!$user instanceof Student) {
            return response()->json([
                'message' => 'Unauthorized. Student access required.'
            ], 403);
        }

        $services = \App\Models\Service::where('status', 'active')
            ->where('availability', 'available')
            ->with(['tutor'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $services,
        ]);
    }

    /**
     * Get student's sessions
     * 
     * GET /api/student/dashboard/sessions
     */
    public function getSessions(Request $request)
    {
        $user = $request->user();
        
        if (!$user instanceof Student) {
            return response()->json([
                'message' => 'Unauthorized. Student access required.'
            ], 403);
        }

        $sessions = \App\Models\Session::where('student_id', $user->student_id)
            ->with(['tutor', 'service', 'payment', 'feedback'])
            ->orderBy('session_date', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $sessions,
        ]);
    }
}

