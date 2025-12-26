<?php

namespace App\Http\Controllers;

use App\Models\Tutor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class TutorController extends Controller
{
    public function index()
    {
        return response()->json(Tutor::with('services')->paginate(20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max(255)',
            'email' => 'required|email|unique:tutors,email',
            'password' => 'required|string|min:8',
        ]);

        $tutor = Tutor::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
            'date_registered' => now(),
        ]);

        return response()->json($tutor, 201);
    }

    public function show(string $id)
    {
        $tutor = Tutor::with('services')->findOrFail($id);
        return response()->json($tutor);
    }

    public function update(Request $request, string $id)
    {
        $tutor = Tutor::findOrFail($id);

        $data = $request->validate([
            'name' => 'sometimes|required|string|max(255)',
            'email' => 'sometimes|required|email|unique:tutors,email,' . $tutor->tutor_id . ',tutor_id',
            'password' => 'sometimes|required|string|min:8',
        ]);

        if (isset($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        }

        $tutor->update($data);

        return response()->json($tutor);
    }

    public function destroy(string $id)
    {
        $tutor = Tutor::findOrFail($id);
        $tutor->delete();

        return response()->json(null, 204);
    }
}

