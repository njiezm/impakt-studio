<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NewsletterSubscriber extends Model
{
    protected $fillable = [
        'email',
        'source',
        'confirmed_at',
        'synced_at',
        'unsubscribed_at',
    ];

    protected $casts = [
        'confirmed_at'    => 'datetime',
        'synced_at'       => 'datetime',
        'unsubscribed_at' => 'datetime',
    ];

    /** Abonnés actifs : inscription confirmée (double opt-in) et non désinscrits. */
    public function scopeActive($query)
    {
        return $query->whereNotNull('confirmed_at')->whereNull('unsubscribed_at');
    }

    /** Vrai si l'abonné reçoit bien la newsletter. */
    public function getIsActiveAttribute(): bool
    {
        return $this->confirmed_at !== null && $this->unsubscribed_at === null;
    }
}
