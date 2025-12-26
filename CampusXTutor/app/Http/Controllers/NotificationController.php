<?php

namespace App\Http\Controllers;

use App\Models\Notification;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function index()
    {
        return response()->json(Notification::with(['student', 'tutor'])->paginate(20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'student_id' => 'nullable|exists:students,student_id',
            'tutor_id' => 'nullable|exists:tutors,tutor_id',
            'message' => 'required|string|max(500)',
            'is_read' => 'boolean',
        ]);

        $notification = Notification::create($data);

        return response()->json($notification, 201);
    }

    public function show(string $id)
    {
        $notification = Notification::with(['student', 'tutor'])->findOrFail($id);
        return response()->json($notification);
    }

    public function update(Request $request, string $id)
    {
        $notification = Notification::findOrFail($id);

        $data = $request->validate([
            'student_id' => 'nullable|exists:students,student_id',
            'tutor_id' => 'nullable|exists:tutors,tutor_id',
            'message' => 'sometimes|required|string|max(500)',
            'is_read' => 'boolean',
        ]);

        $notification->update($data);

        return response()->json($notification);
    }

    public function destroy(string $id)
    {
        $notification = Notification::findOrFail($id);
        $notification->delete();

        return response()->json(null, 204);
    }
}

