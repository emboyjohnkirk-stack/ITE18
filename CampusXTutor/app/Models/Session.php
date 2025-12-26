<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Session extends Model
{
    use HasFactory;

    protected $table = 'tutoring_sessions';
    protected $primaryKey = 'session_id';

    protected $fillable = [
        'student_id',
        'tutor_id',
        'service_id',
        'payment_id',
        'session_date',
        'duration',
        'location',
        'notes',
        'start_time',
        'end_time',
        'status',
        'cancelled_by',
        'cancellation_reason',
    ];

    protected $casts = [
        'session_date' => 'datetime',
        'duration' => 'integer',
    ];

    public function student()
    {
        return $this->belongsTo(Student::class, 'student_id', 'student_id');
    }

    public function tutor()
    {
        return $this->belongsTo(Tutor::class, 'tutor_id', 'tutor_id');
    }

    public function service()
    {
        return $this->belongsTo(Service::class, 'service_id', 'service_id');
    }

    public function payment()
    {
        return $this->belongsTo(Payment::class, 'payment_id', 'payment_id');
    }

    public function feedback()
    {
        return $this->hasOne(Feedback::class, 'session_id', 'session_id');
    }
}

