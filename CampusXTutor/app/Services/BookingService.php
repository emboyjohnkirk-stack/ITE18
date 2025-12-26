<?php

namespace App\Services;

use App\Models\Session;
use App\Models\Service;
use App\Models\Student;
use App\Models\Tutor;
use App\Models\Payment;
use App\Models\Notification;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

/**
 * BookingService handles all booking/session creation logic with transaction safety
 * and double-booking prevention.
 */
class BookingService
{
    /**
     * Create a new session booking with transaction safety
     * Prevents double bookings using database locking
     * 
     * @param array $data Booking data
     * @return Session Created session with relationships loaded
     * @throws ValidationException
     */
    public function createBooking(array $data): Session
    {
        // Validate required relationships exist
        $student = Student::findOrFail($data['student_id']);
        $tutor = Tutor::findOrFail($data['tutor_id']);
        $service = Service::findOrFail($data['service_id']);

        // Verify service belongs to tutor
        if ($service->tutor_id !== $tutor->tutor_id) {
            throw ValidationException::withMessages([
                'service_id' => ['The service does not belong to the specified tutor.'],
            ]);
        }

        // Verify service is active and available
        if ($service->status !== 'active' || $service->availability !== 'available') {
            throw ValidationException::withMessages([
                'service_id' => ['The service is not available for booking.'],
            ]);
        }

        // Use database transaction with locking to prevent double bookings
        return DB::transaction(function () use ($data, $service, $student, $tutor) {
            // Lock the service row to prevent concurrent bookings
            $lockedService = Service::where('service_id', $service->service_id)
                ->lockForUpdate()
                ->firstOrFail();

            // Check for existing overlapping bookings for the same tutor at the same time
            $sessionDate = $data['session_date'];
            $startTime = $data['start_time'] ?? null;
            $endTime = $data['end_time'] ?? null;
            $duration = $data['duration'] ?? $lockedService->duration;

            // Calculate end time if not provided
            if (!$endTime && $startTime) {
                $startDateTime = Carbon::parse($sessionDate . ' ' . $startTime);
                $endDateTime = $startDateTime->copy()->addMinutes($duration);
                $endTime = $endDateTime->format('H:i:s');
            }

            // Check for overlapping sessions
            $overlappingSession = Session::where('tutor_id', $tutor->tutor_id)
                ->where('status', '!=', 'cancelled')
                ->where(function ($query) use ($sessionDate, $startTime, $endTime) {
                    $query->where('session_date', $sessionDate);
                    if ($startTime && $endTime) {
                        $query->where(function ($q) use ($startTime, $endTime) {
                            // Check if new booking overlaps with existing booking
                            $q->where(function ($subQ) use ($startTime, $endTime) {
                                $subQ->whereBetween('start_time', [$startTime, $endTime])
                                    ->orWhereBetween('end_time', [$startTime, $endTime])
                                    ->orWhere(function ($timeQ) use ($startTime, $endTime) {
                                        $timeQ->where('start_time', '<=', $startTime)
                                            ->where('end_time', '>=', $endTime);
                                    });
                            });
                        });
                    }
                })
                ->first();

            if ($overlappingSession) {
                throw ValidationException::withMessages([
                    'session_date' => ['The tutor already has a booking at this time. Please choose a different time.'],
                ]);
            }

            // Create payment record if payment data is provided
            $paymentId = $data['payment_id'] ?? null;
            if (isset($data['payment']) && !$paymentId) {
                $payment = Payment::create([
                    'student_id' => $student->student_id,
                    'tutor_id' => $tutor->tutor_id,
                    'amount' => $data['payment']['amount'] ?? $lockedService->rate,
                    'payment_method' => $data['payment']['payment_method'] ?? 'online',
                    'payment_status' => $data['payment']['payment_status'] ?? 'pending',
                    'payment_date' => now(),
                ]);
                $paymentId = $payment->payment_id;
            }

            // Create the session
            $session = Session::create([
                'student_id' => $student->student_id,
                'tutor_id' => $tutor->tutor_id,
                'service_id' => $lockedService->service_id,
                'payment_id' => $paymentId,
                'session_date' => $sessionDate,
                'duration' => $duration,
                'location' => $data['location'] ?? null,
                'notes' => $data['notes'] ?? null,
                'start_time' => $startTime,
                'end_time' => $endTime,
                'status' => $data['status'] ?? 'pending',
            ]);

            // Create notifications for both student and tutor
            $this->createBookingNotifications($session, $student, $tutor);

            // Load relationships before returning
            $session->load(['student', 'tutor', 'service', 'payment']);

            Log::info('Booking created successfully', [
                'session_id' => $session->session_id,
                'student_id' => $student->student_id,
                'tutor_id' => $tutor->tutor_id,
            ]);

            return $session;
        });
    }

    /**
     * Update session status with validation
     * 
     * @param Session $session
     * @param string $status New status
     * @param string|null $cancelledBy Who cancelled (student/tutor)
     * @param string|null $cancellationReason Reason for cancellation
     * @return Session Updated session
     */
    public function updateSessionStatus(
        Session $session,
        string $status,
        ?string $cancelledBy = null,
        ?string $cancellationReason = null
    ): Session {
        $validStatuses = ['pending', 'approved', 'completed', 'cancelled'];
        
        if (!in_array($status, $validStatuses)) {
            throw ValidationException::withMessages([
                'status' => ['Invalid status. Must be one of: ' . implode(', ', $validStatuses)],
            ]);
        }

        $session->update([
            'status' => $status,
            'cancelled_by' => $status === 'cancelled' ? $cancelledBy : null,
            'cancellation_reason' => $status === 'cancelled' ? $cancellationReason : null,
        ]);

        // Create notification for status change
        $this->createStatusChangeNotification($session, $status);

        $session->load(['student', 'tutor', 'service', 'payment']);

        return $session;
    }

    /**
     * Create notifications when a booking is created
     */
    private function createBookingNotifications(Session $session, Student $student, Tutor $tutor): void
    {
        // Notify tutor
        Notification::create([
            'tutor_id' => $tutor->tutor_id,
            'message' => "New booking request from {$student->name} for {$session->service->service_name}",
            'is_read' => false,
        ]);

        // Notify student
        Notification::create([
            'student_id' => $student->student_id,
            'message' => "Your booking request for {$session->service->service_name} with {$tutor->name} has been submitted",
            'is_read' => false,
        ]);
    }

    /**
     * Create notification when session status changes
     */
    private function createStatusChangeNotification(Session $session, string $status): void
    {
        $statusMessages = [
            'approved' => "Your booking has been approved by {$session->tutor->name}",
            'completed' => "Your session with {$session->tutor->name} has been marked as completed",
            'cancelled' => "Your booking has been cancelled",
        ];

        if (isset($statusMessages[$status])) {
            Notification::create([
                'student_id' => $session->student_id,
                'message' => $statusMessages[$status],
                'is_read' => false,
            ]);
        }
    }
}

