<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    protected $fillable = [
        'name',
        'email',
        'phone',
        'company',
        'project_type',
        'message',
        'newsletter',
        'ip_address',
        'read_at',
    ];

    protected $casts = [
        'newsletter' => 'boolean',
        'read_at'    => 'datetime',
    ];

    /** Libellés lisibles pour les types de projet. */
    public const PROJECT_TYPES = [
        'branding' => 'Branding & Identité',
        'video'    => 'Production Vidéo',
        'web'      => 'Web Design',
        'strategy' => 'Stratégie Digitale',
        'other'    => 'Autre',
    ];

    public function getProjectTypeLabelAttribute(): string
    {
        return self::PROJECT_TYPES[$this->project_type] ?? ucfirst($this->project_type);
    }

    public function scopeUnread($query)
    {
        return $query->whereNull('read_at');
    }
}
