<?php

namespace App\Services;

use App\Models\Service;
use App\Models\Tutor;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

/**
 * ServiceService handles all service-related business logic
 * Ensures proper authorization and data validation
 */
class ServiceService
{
    /**
     * Create a new service for a tutor
     * 
     * @param Tutor $tutor The tutor creating the service
     * @param array $data Service data
     * @return Service Created service with tutor relationship
     */
    public function createService(Tutor $tutor, array $data): Service
    {
        // Ensure tutor_id matches authenticated tutor
        $data['tutor_id'] = $tutor->tutor_id;
        $data['status'] = $data['status'] ?? 'active';
        $data['duration'] = $data['duration'] ?? 60;

        $service = Service::create($data);
        $service->load('tutor');

        Log::info('Service created', [
            'service_id' => $service->service_id,
            'tutor_id' => $tutor->tutor_id,
        ]);

        return $service;
    }

    /**
     * Update a service with authorization check
     * 
     * @param Service $service Service to update
     * @param Tutor $tutor Authenticated tutor
     * @param array $data Update data
     * @return Service Updated service
     * @throws ValidationException
     */
    public function updateService(Service $service, Tutor $tutor, array $data): Service
    {
        // Verify tutor owns the service
        if ($service->tutor_id !== $tutor->tutor_id) {
            throw ValidationException::withMessages([
                'service_id' => ['You do not have permission to update this service.'],
            ]);
        }

        $service->update($data);
        $service->load('tutor');

        Log::info('Service updated', [
            'service_id' => $service->service_id,
            'tutor_id' => $tutor->tutor_id,
        ]);

        return $service;
    }

    /**
     * Delete a service with authorization check
     * 
     * @param Service $service Service to delete
     * @param Tutor $tutor Authenticated tutor
     * @throws ValidationException
     */
    public function deleteService(Service $service, Tutor $tutor): void
    {
        // Verify tutor owns the service
        if ($service->tutor_id !== $tutor->tutor_id) {
            throw ValidationException::withMessages([
                'service_id' => ['You do not have permission to delete this service.'],
            ]);
        }

        $serviceId = $service->service_id;
        $service->delete();

        Log::info('Service deleted', [
            'service_id' => $serviceId,
            'tutor_id' => $tutor->tutor_id,
        ]);
    }

    /**
     * Get all active services available for booking
     * 
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function getAvailableServices()
    {
        return Service::where('status', 'active')
            ->where('availability', 'available')
            ->with('tutor')
            ->orderBy('created_at', 'desc')
            ->get();
    }

    /**
     * Get services for a specific tutor
     * 
     * @param Tutor $tutor
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function getTutorServices(Tutor $tutor)
    {
        return Service::where('tutor_id', $tutor->tutor_id)
            ->with('tutor')
            ->orderBy('created_at', 'desc')
            ->get();
    }
}

