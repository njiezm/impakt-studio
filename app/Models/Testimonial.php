<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    protected $fillable = [
        'name', 'role', 'content', 'rating', 'is_published', 'sort_order',
    ];

    protected $casts = [
        'rating'       => 'integer',
        'is_published' => 'boolean',
    ];

    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    /** Ordre d'affichage défini dans l'admin, puis les plus récents. */
    public function scopeOrdered($query)
    {
        return $query->orderBy('sort_order')->orderByDesc('id');
    }

    /** Initiales affichées à la place d'une photo (ex. « Marie Dupont » → « MD »). */
    public function getInitialsAttribute(): string
    {
        return \App\Support\Agency::initials($this->name);
    }
}
