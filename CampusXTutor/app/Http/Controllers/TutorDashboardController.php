<?php

namespace App\Http\Controllers;

use App\Models\Tutor;
use App\Services\DashboardService;
use Illuminate\Http\Request;

/**
 * TutorDashboardController provides database-driven data for tutor dashboard
 * All data is fetched from the database with proper relationships
 */
class TutorDashboardController extends Controller
{
    protected DashboardService $dashboardService;

    public function __construct(DashboardService $dashboardService)
    {
        $this->dashboardService = $dashboardService;
    }

    /**
     * Get complete tutor dashboard data
     * Returns tutor's services, all sessions, payments, feedback, and statistics
     * 
     * GET /api/tutor/dashboard
     */
    public function index(Request $request)
    {
        // Get authenticated tutor
        $user = $request->user();
        
        if (!$user instanceof Tutor) {
            return response()->json([
                'message' => 'Unauthorized. Tutor access required.'
            ], 403);
        }

        // Fetch all dashboard data from database
        $dashboardData = $this->dashboardService->getTutorDashboardData($user);

        return response()->json([
            'success' => true,
            'data' => $dashboardData,
        ]);
    }

    /**
     * Get tutor's services
     * 
     * GET /api/tutor/dashboard/services
     */
    public function getServices(Request $request)
    {
        $user = $request->user();
        
        if (!$user instanceof Tutor) {
            return response()->json([
                'message' => 'Unauthorized. Tutor access required.'
            ], 403);
        }

        $services = \App\Models\Service::where('tutor_id', $user->tutor_id)
            ->withCount('sessions')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $services,
        ]);
    }

    /**
     * Get tutor's sessions
     * 
     * GET /api/tutor/dashboard/sessions
     */
    public function getSessions(Request $request)
    {
        $user = $request->user();
        
        if (!$user instanceof Tutor) {
            return response()->json([
                'message' => 'Unauthorized. Tutor access required.'
            ], 403);
        }

        $sessions = \App\Models\Session::where('tutor_id', $user->tutor_id)
            ->with(['student', 'service', 'payment', 'feedback'])
            ->orderBy('session_date', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $sessions,
        ]);
    }
}

