<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NewsletterSubscriber extends Model
{
    protected $fillable = [
        'email',
        'source',
        'synced_at',
        'unsubscribed_at',
    ];

    protected $casts = [
        'synced_at'       => 'datetime',
        'unsubscribed_at' => 'datetime',
    ];
}
