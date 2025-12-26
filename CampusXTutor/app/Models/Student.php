<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Student extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $primaryKey = 'student_id';

    protected $fillable = [
        'name',
        'email',
        'password',
        'date_registered',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $appends = [
        'id',
        'role',
    ];

    protected $casts = [
        // Passwords are already hashed explicitly in the AuthController.
        // Keeping a "hashed" cast here would double-hash and break login.
        'date_registered' => 'datetime',
    ];

    public function sessions()
    {
        return $this->hasMany(Session::class, 'student_id', 'student_id');
    }

    public function payments()
    {
        return $this->hasMany(Payment::class, 'student_id', 'student_id');
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class, 'student_id', 'student_id');
    }

    public function getIdAttribute(): int
    {
        return $this->attributes[$this->primaryKey];
    }

    public function getRoleAttribute(): string
    {
        return 'student';
    }
}

