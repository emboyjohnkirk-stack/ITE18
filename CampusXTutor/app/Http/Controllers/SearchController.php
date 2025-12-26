<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Tutor;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function index(Request $request)
    {
        $data = $request->validate([
            'q' => 'required|string|min:2',
        ]);

        $query = $data['q'];

        $tutors = Tutor::where('name', 'like', "%{$query}%")
            ->orWhere('email', 'like', "%{$query}%")
            ->with('services')
            ->get();

        $services = Service::where('service_name', 'like', "%{$query}%")
            ->orWhere('description', 'like', "%{$query}%")
            ->with('tutor')
            ->get();

        return response()->json([
            'tutors' => $tutors,
            'services' => $services,
        ]);
    }

    public function show(string $id)
    {
        return response()->json(['message' => 'Use the search query parameter q'], 400);
    }

    public function store(Request $request)
    {
        return response()->json(['message' => 'Search is read-only'], 405);
    }

    public function update(Request $request, string $id)
    {
        return response()->json(['message' => 'Search is read-only'], 405);
    }

    public function destroy(string $id)
    {
        return response()->json(['message' => 'Search is read-only'], 405);
    }
}

