<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;

    protected $primaryKey = 'service_id';

    protected $fillable = [
        'tutor_id',
        'service_name',
        'subject',
        'description',
        'availability',
        'status',
        'tags',
        'rate',
        'duration',
        'what_youll_learn',
        'requirements',
    ];

    protected $casts = [
        'tags' => 'array',
        'what_youll_learn' => 'array',
        'requirements' => 'array',
    ];

    public function tutor()
    {
        return $this->belongsTo(Tutor::class, 'tutor_id', 'tutor_id');
    }

    public function sessions()
    {
        return $this->hasMany(Session::class, 'service_id', 'service_id');
    }
}

