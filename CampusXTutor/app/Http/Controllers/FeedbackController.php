<?php

namespace App\Http\Controllers;

use App\Models\Feedback;
use Illuminate\Http\Request;

class FeedbackController extends Controller
{
    public function index()
    {
        return response()->json(Feedback::with('session')->paginate(20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'session_id' => 'required|exists:sessions,session_id|unique:feedback,session_id',
            'rating' => 'required|integer|min:1|max:5',
            'comments' => 'nullable|string',
        ]);

        $feedback = Feedback::create($data);

        return response()->json($feedback, 201);
    }

    public function show(string $id)
    {
        $feedback = Feedback::with('session')->findOrFail($id);
        return response()->json($feedback);
    }

    public function update(Request $request, string $id)
    {
        $feedback = Feedback::findOrFail($id);

        $data = $request->validate([
            'rating' => 'sometimes|required|integer|min:1|max:5',
            'comments' => 'nullable|string',
        ]);

        $feedback->update($data);

        return response()->json($feedback);
    }

    public function destroy(string $id)
    {
        $feedback = Feedback::findOrFail($id);
        $feedback->delete();

        return response()->json(null, 204);
    }
}

