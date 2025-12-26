<?php

namespace App\Http\Controllers;

use App\Models\Session;
use App\Models\Student;
use App\Models\Tutor;
use App\Services\BookingService;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

/**
 * SessionController handles session/booking CRUD operations
 * Uses BookingService for business logic with transaction safety
 */
class SessionController extends Controller
{
    protected BookingService $bookingService;

    public function __construct(BookingService $bookingService)
    {
        $this->bookingService = $bookingService;
    }

    /**
     * List all sessions (with pagination)
     * GET /api/sessions
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        // If user is a student, only show their sessions
        if ($user instanceof Student) {
            $sessions = Session::where('student_id', $user->student_id)
                ->with(['student', 'tutor', 'service', 'payment'])
                ->orderBy('session_date', 'desc')
                ->paginate(20);
        }
        // If user is a tutor, only show their sessions
        elseif ($user instanceof Tutor) {
            $sessions = Session::where('tutor_id', $user->tutor_id)
                ->with(['student', 'tutor', 'service', 'payment'])
                ->orderBy('session_date', 'desc')
                ->paginate(20);
        }
        // Admin or unauthenticated - show all
        else {
            $sessions = Session::with(['student', 'tutor', 'service', 'payment'])
                ->orderBy('session_date', 'desc')
                ->paginate(20);
        }

        return response()->json($sessions);
    }

    /**
     * Create a new booking/session
     * Uses BookingService with transaction safety and double-booking prevention
     * POST /api/sessions
     */
    public function store(Request $request)
    {
        $user = $request->user();
        
        // Ensure student is creating the booking
        if (!$user instanceof Student) {
            return response()->json([
                'message' => 'Only students can create bookings.'
            ], 403);
        }

        $data = $request->validate([
            'tutor_id' => 'required|exists:tutors,tutor_id',
            'service_id' => 'required|exists:services,service_id',
            'session_date' => 'required|date|after_or_equal:today',
            'duration' => 'nullable|integer|min:15',
            'location' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
            'start_time' => 'nullable|string|max:20',
            'end_time' => 'nullable|string|max:20',
            'payment' => 'nullable|array',
            'payment.amount' => 'nullable|numeric|min:0',
            'payment.payment_method' => 'nullable|string|max:50',
            'payment.payment_status' => 'nullable|string|in:pending,completed,failed',
        ]);

        // Set student_id from authenticated user
        $data['student_id'] = $user->student_id;
        $data['status'] = 'pending'; // All new bookings start as pending

        try {
            // Use BookingService to create booking with transaction safety
            $session = $this->bookingService->createBooking($data);

            return response()->json([
                'success' => true,
                'message' => 'Booking created successfully',
                'data' => $session,
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create booking: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Show a specific session
     * GET /api/sessions/{id}
     */
    public function show(Request $request, string $id)
    {
        $session = Session::with(['student', 'tutor', 'service', 'payment', 'feedback'])->findOrFail($id);
        
        $user = $request->user();
        
        // Authorization: students can only see their own sessions, tutors can only see their own sessions
        if ($user instanceof Student && $session->student_id !== $user->student_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        if ($user instanceof Tutor && $session->tutor_id !== $user->tutor_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return response()->json($session);
    }

    /**
     * Update a session
     * PUT /api/sessions/{id}
     */
    public function update(Request $request, string $id)
    {
        $session = Session::findOrFail($id);
        $user = $request->user();

        // Authorization check
        if ($user instanceof Student && $session->student_id !== $user->student_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        if ($user instanceof Tutor && $session->tutor_id !== $user->tutor_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $data = $request->validate([
            'session_date' => 'sometimes|required|date',
            'duration' => 'nullable|integer|min:15',
            'location' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
            'start_time' => 'nullable|string|max:20',
            'end_time' => 'nullable|string|max:20',
            'status' => 'sometimes|required|string|in:pending,approved,completed,cancelled',
            'cancelled_by' => 'nullable|string|in:student,tutor',
            'cancellation_reason' => 'nullable|string',
        ]);

        // If status is being updated, use BookingService
        if (isset($data['status']) && $data['status'] !== $session->status) {
            try {
                $session = $this->bookingService->updateSessionStatus(
                    $session,
                    $data['status'],
                    $data['cancelled_by'] ?? null,
                    $data['cancellation_reason'] ?? null
                );
                // Remove status from data array since it's already handled
                unset($data['status'], $data['cancelled_by'], $data['cancellation_reason']);
            } catch (ValidationException $e) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $e->errors(),
                ], 422);
            }
        }

        // Update other fields
        if (!empty($data)) {
            $session->update($data);
        }

        $session->load(['student', 'tutor', 'service', 'payment']);

        return response()->json([
            'success' => true,
            'message' => 'Session updated successfully',
            'data' => $session,
        ]);
    }

    /**
     * Delete a session (cancel booking)
     * DELETE /api/sessions/{id}
     */
    public function destroy(Request $request, string $id)
    {
        $session = Session::findOrFail($id);
        $user = $request->user();

        // Authorization: only student or tutor who owns the session can delete
        if ($user instanceof Student && $session->student_id !== $user->student_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        if ($user instanceof Tutor && $session->tutor_id !== $user->tutor_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Instead of deleting, mark as cancelled
        $cancelledBy = $user instanceof Student ? 'student' : 'tutor';
        $this->bookingService->updateSessionStatus(
            $session,
            'cancelled',
            $cancelledBy,
            'Deleted by ' . $cancelledBy
        );

        return response()->json([
            'success' => true,
            'message' => 'Session cancelled successfully',
        ], 200);
    }
}

