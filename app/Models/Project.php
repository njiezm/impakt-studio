<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Project extends Model
{
    protected $fillable = [
        'title', 'slug', 'category', 'excerpt', 'client', 'year',
        'image_path', 'gallery', 'description', 'services', 'result', 'is_published', 'sort_order',
    ];

    protected $casts = [
        'services'     => 'array',
        'gallery'      => 'array',
        'is_published' => 'boolean',
    ];

    /** Catégories disponibles (clé => libellé). */
    public const CATEGORIES = [
        'branding' => 'Branding',
        'video'    => 'Vidéo',
        'photo'    => 'Photo',
        'web'      => 'Web',
        'social'   => 'Social',
        'motion'   => 'Motion Design',
        'print'    => 'Print',
    ];

    protected static function booted(): void
    {
        static::creating(function (Project $project) {
            if (empty($project->slug)) {
                $project->slug = static::uniqueSlug($project->title);
            }
        });
    }

    public static function uniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'projet';
        $slug = $base;
        $i = 2;
        while (static::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = $base.'-'.$i++;
        }

        return $slug;
    }

    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    /** Libellé lisible de la catégorie. */
    public function getCategoryLabelAttribute(): string
    {
        return self::CATEGORIES[$this->category] ?? ucfirst((string) $this->category);
    }

    /** URL de l'image : fichier uploadé, sinon placeholder. */
    public function getImageAttribute(): string
    {
        if ($this->image_path && Storage::disk('public')->exists($this->image_path)) {
            return Storage::disk('public')->url($this->image_path);
        }

        // Placeholder tant qu'aucun visuel n'est déposé
        return 'https://picsum.photos/seed/'.urlencode($this->slug ?: 'impakt').'/800/600.jpg';
    }

    /** Alias pour compatibilité avec les vues (année du projet). */
    public function getDateAttribute(): ?string
    {
        return $this->year;
    }

    /** URLs publiques des images de la galerie. */
    public function getGalleryUrlsAttribute(): array
    {
        return collect($this->gallery ?? [])
            ->filter(fn ($path) => Storage::disk('public')->exists($path))
            ->map(fn ($path) => Storage::disk('public')->url($path))
            ->values()
            ->all();
    }
}
