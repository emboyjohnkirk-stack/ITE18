<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Tutor extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $primaryKey = 'tutor_id';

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

    public function services()
    {
        return $this->hasMany(Service::class, 'tutor_id', 'tutor_id');
    }

    public function sessions()
    {
        return $this->hasMany(Session::class, 'tutor_id', 'tutor_id');
    }

    /**
     * Get sessions through services (hasManyThrough relationship)
     * This allows accessing all sessions booked under tutor's services
     */
    public function sessionsThroughServices()
    {
        return $this->hasManyThrough(
            Session::class,
            Service::class,
            'tutor_id', // Foreign key on services table
            'service_id', // Foreign key on sessions table
            'tutor_id', // Local key on tutors table
            'service_id' // Local key on services table
        );
    }

    public function payments()
    {
        return $this->hasMany(Payment::class, 'tutor_id', 'tutor_id');
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class, 'tutor_id', 'tutor_id');
    }

    public function getIdAttribute(): int
    {
        return $this->attributes[$this->primaryKey];
    }

    public function getRoleAttribute(): string
    {
        return 'tutor';
    }
}

