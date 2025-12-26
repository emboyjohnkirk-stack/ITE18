<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Models\Tutor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'type' => 'required|in:tutor,student',
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:tutors,email|unique:students,email',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $payload = [
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
            'date_registered' => now(),
        ];

        $user = $data['type'] === 'tutor'
            ? Tutor::create($payload)
            : Student::create($payload);

        $token = $user->createToken($data['type'] . '-token')->plainTextToken;
        $normalizedUser = $this->transformUser($user, $data['type']);

        return response()->json([
            'message' => 'Registration successful',
            'type' => $data['type'],
            'user' => $normalizedUser,
            'token' => $token,
            'redirect_to' => $data['type'] . '/dashboard',
        ], 201);
    }

    public function login(Request $request)
    {
        $data = $request->validate([
            'type' => 'nullable|in:tutor,student',
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        // Allow login even if the caller supplies the wrong role by checking both tables.
        $rolesToCheck = match ($data['type'] ?? null) {
            'tutor' => ['tutor', 'student'],
            'student' => ['student', 'tutor'],
            default => ['tutor', 'student'],
        };

        $user = null;
        $resolvedRole = $data['type'];

        foreach ($rolesToCheck as $role) {
            $candidate = $role === 'tutor'
                ? Tutor::where('email', $data['email'])->first()
                : Student::where('email', $data['email'])->first();

            if ($candidate) {
                if (! Hash::check($data['password'], $candidate->password)) {
                    throw ValidationException::withMessages([
                        'email' => ['The provided credentials are incorrect.'],
                    ]);
                }

                $user = $candidate;
                $resolvedRole = $role;
                break;
            }
        }

        if (! $user) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $token = $user->createToken($resolvedRole . '-token')->plainTextToken;
        $normalizedUser = $this->transformUser($user, $resolvedRole);

        return response()->json([
            'message' => 'Login successful',
            'type' => $resolvedRole,
            'token' => $token,
            'user' => $normalizedUser,
            'redirect_to' => $resolvedRole . '/dashboard',
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out',
        ]);
    }

    private function transformUser(Student|Tutor $user, string $role): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $role,
        ];
    }
}

