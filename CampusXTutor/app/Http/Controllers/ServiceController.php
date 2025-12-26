<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Tutor;
use App\Services\ServiceService;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

/**
 * ServiceController handles service CRUD operations
 * Uses ServiceService for business logic with proper authorization
 */
class ServiceController extends Controller
{
    protected ServiceService $serviceService;

    public function __construct(ServiceService $serviceService)
    {
        $this->serviceService = $serviceService;
    }

    /**
     * List all services (available for booking)
     * GET /api/services
     */
    public function index(Request $request)
    {
        // If authenticated user is a tutor, show only their services
        $user = $request->user();
        
        if ($user instanceof Tutor) {
            $services = $this->serviceService->getTutorServices($user);
            return response()->json($services);
        }

        // For students or unauthenticated users, show all available services
        $services = $this->serviceService->getAvailableServices();
        return response()->json($services);
    }

    /**
     * Create a new service
     * Only tutors can create services
     * POST /api/services
     */
    public function store(Request $request)
    {
        $user = $request->user();

        // Only tutors can create services
        if (!$user instanceof Tutor) {
            return response()->json([
                'message' => 'Only tutors can create services.'
            ], 403);
        }

        $data = $request->validate([
            'service_name' => 'required|string|max:255',
            'subject' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'availability' => 'required|string|in:available,unavailable,busy',
            'status' => 'nullable|in:active,inactive,draft',
            'tags' => 'nullable|array',
            'tags.*' => 'string|max:100',
            'rate' => 'required|numeric|min:0',
            'duration' => 'nullable|integer|min:15',
            'what_youll_learn' => 'nullable|array',
            'what_youll_learn.*' => 'string|max:500',
            'requirements' => 'nullable|array',
            'requirements.*' => 'string|max:500',
        ]);

        try {
            $service = $this->serviceService->createService($user, $data);

            return response()->json([
                'success' => true,
                'message' => 'Service created successfully',
                'data' => $service,
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        }
    }

    /**
     * Show a specific service
     * GET /api/services/{id}
     */
    public function show(string $id)
    {
        $service = Service::with(['tutor', 'sessions'])->findOrFail($id);
        return response()->json($service);
    }

    /**
     * Update a service
     * Only the tutor who owns the service can update it
     * PUT /api/services/{id}
     */
    public function update(Request $request, string $id)
    {
        $service = Service::findOrFail($id);
        $user = $request->user();

        // Only tutors can update services
        if (!$user instanceof Tutor) {
            return response()->json([
                'message' => 'Only tutors can update services.'
            ], 403);
        }

        $data = $request->validate([
            'service_name' => 'sometimes|required|string|max:255',
            'subject' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'availability' => 'sometimes|required|string|in:available,unavailable,busy',
            'status' => 'nullable|in:active,inactive,draft',
            'tags' => 'nullable|array',
            'tags.*' => 'string|max:100',
            'rate' => 'sometimes|required|numeric|min:0',
            'duration' => 'nullable|integer|min:15',
            'what_youll_learn' => 'nullable|array',
            'what_youll_learn.*' => 'string|max:500',
            'requirements' => 'nullable|array',
            'requirements.*' => 'string|max:500',
        ]);

        try {
            $service = $this->serviceService->updateService($service, $user, $data);

            return response()->json([
                'success' => true,
                'message' => 'Service updated successfully',
                'data' => $service,
            ]);
        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        }
    }

    /**
     * Delete a service
     * Only the tutor who owns the service can delete it
     * DELETE /api/services/{id}
     */
    public function destroy(Request $request, string $id)
    {
        $service = Service::findOrFail($id);
        $user = $request->user();

        // Only tutors can delete services
        if (!$user instanceof Tutor) {
            return response()->json([
                'message' => 'Only tutors can delete services.'
            ], 403);
        }

        try {
            $this->serviceService->deleteService($service, $user);

            return response()->json([
                'success' => true,
                'message' => 'Service deleted successfully',
            ], 200);
        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        }
    }
}
