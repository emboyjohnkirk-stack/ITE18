<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Models\Tutor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;

class GoogleAuthController extends Controller
{
    public function redirect(Request $request)
    {
        $request->validate([
            'type' => 'nullable|in:student,tutor',
            'mode' => 'nullable|in:login,register',
        ]);

        $state = base64_encode(json_encode([
            'type' => $request->input('type'),
            'mode' => $request->input('mode', 'login'),
            'redirect_url' => $request->input('redirect_url'),
        ]));

        return Socialite::driver('google')
            ->stateless()
            ->with(['state' => $state])
            ->redirect();
    }

    public function callback(Request $request)
    {
        $statePayload = null;

        if ($request->has('state')) {
            $decoded = base64_decode($request->input('state'), true);

            if ($decoded !== false) {
                $statePayload = json_decode($decoded, true);
            }
        }

                $googleUser = Socialite::driver('google')->stateless()->user();

        $email = $googleUser->getEmail();
        $name = $googleUser->getName() ?? $googleUser->getNickname() ?? 'Google User';

        $resolvedRole = $statePayload['type'] ?? null;
        $mode = $statePayload['mode'] ?? 'login';

        $user = null;

        // Try to find existing user in both tables
        $student = Student::where('email', $email)->first();
        $tutor = Tutor::where('email', $email)->first();

        if ($student) {
            $user = $student;
            $resolvedRole ??= 'student';
        } elseif ($tutor) {
            $user = $tutor;
            $resolvedRole ??= 'tutor';
        } elseif ($mode === 'register') {
            // Create new user based on requested type, default to student
            $roleToCreate = $resolvedRole ?? 'student';

            $payload = [
                'name' => $name,
                'email' => $email,
                'password' => Hash::make(Str::random(32)),
                'date_registered' => now(),
            ];

            if ($roleToCreate === 'tutor') {
                $user = Tutor::create($payload);
                $resolvedRole = 'tutor';
            } else {
                $user = Student::create($payload);
                $resolvedRole = 'student';
            }
        }

        if (! $user || ! $resolvedRole) {
            return redirect()->away(
                ($statePayload['redirect_url'] ?? config('app.frontend_url', 'http://localhost:3000'))
                . '/auth/error?reason=no_account'
            );
        }

        $token = $user->createToken($resolvedRole . '-token')->plainTextToken;

        $frontendBase = $statePayload['redirect_url'] ?? config('app.frontend_url', 'http://localhost:3000');

        $redirectTo = $resolvedRole === 'tutor'
            ? '/tutor/dashboard'
            : '/student/dashboard';

        $query = http_build_query([
            'token' => $token,
            'type' => $resolvedRole,
            'user_id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'redirect_to' => $redirectTo,
        ]);

        return redirect()->away(rtrim($frontendBase, '/') . '/auth/google/callback?' . $query);
    }
}


