<?php

namespace App\Http\Controllers;

use App\Models\Feedback;
use App\Models\Payment;
use App\Models\Service;
use App\Models\Session;
use App\Models\Student;
use App\Models\Tutor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function index()
    {
        $summary = [
            'tutors' => Tutor::count(),
            'students' => Student::count(),
            'services' => Service::count(),
            'sessions' => Session::count(),
            'payments' => Payment::count(),
            'revenue' => Payment::sum('amount'),
            'avg_rating' => Feedback::avg('rating'),
            'pending_sessions' => Session::where('status', 'scheduled')->count(),
        ];

        return response()->json($summary);
    }

    public function show(string $tutorId)
    {
        $report = [
            'services' => Service::where('tutor_id', $tutorId)->count(),
            'sessions' => Session::where('tutor_id', $tutorId)->count(),
            'revenue' => Payment::where('tutor_id', $tutorId)->sum('amount'),
            'avg_rating' => Feedback::whereHas('session', fn ($q) => $q->where('tutor_id', $tutorId))->avg('rating'),
        ];

        return response()->json($report);
    }

    public function store(Request $request)
    {
        return response()->json(['message' => 'Reports are read-only'], 405);
    }

    public function update(Request $request, string $id)
    {
        return response()->json(['message' => 'Reports are read-only'], 405);
    }

    public function destroy(string $id)
    {
        return response()->json(['message' => 'Reports are read-only'], 405);
    }
}

