<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profile</title>
    <!--
        Simple standalone profile page placeholder.
        Not wired into routes; add a controller/route to render this if needed.
    -->
    <style>
        body { font-family: Arial, sans-serif; background: #f7fafc; margin: 0; padding: 0; }
        .container { max-width: 800px; margin: 40px auto; background: #fff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); padding: 24px; }
        h1 { margin-top: 0; color: #1f2937; }
        .field { margin-bottom: 16px; }
        .label { display: block; font-weight: bold; color: #4b5563; margin-bottom: 4px; }
        .value { padding: 10px 12px; border: 1px solid #e5e7eb; border-radius: 6px; background: #f9fafb; color: #111827; }
    </style>
</head>
<body>
    <div class="container">
        <h1>User Profile</h1>
        <p>This is a placeholder view. Hook it up to your routes/controllers and pass real user data to display or edit.</p>

        <div class="field">
            <span class="label">Name</span>
            <div class="value">{{ $user->name ?? 'Your name here' }}</div>
        </div>

        <div class="field">
            <span class="label">Email</span>
            <div class="value">{{ $user->email ?? 'you@example.com' }}</div>
        </div>

        <div class="field">
            <span class="label">Role</span>
            <div class="value">{{ $user->role ?? 'student / tutor / staff / admin' }}</div>
        </div>
    </div>
</body>
</html>

