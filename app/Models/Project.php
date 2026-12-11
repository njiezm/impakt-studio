<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Project extends Model
{
    protected $fillable = [
        'title', 'slug', 'category', 'excerpt', 'client', 'year',
        'image_path', 'gallery', 'description', 'services', 'result', 'is_published', 'featured', 'sort_order',
    ];

    protected $casts = [
        'services'     => 'array',
        'gallery'      => 'array',
        'is_published' => 'boolean',
        'featured'     => 'boolean',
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

    /** Visuel neutre affiché tant qu'aucune image n'est déposée. */
    public const PLACEHOLDER_IMAGE = 'images/placeholder-projet.svg';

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

    /** Réalisations mises en avant sur la page d'accueil. */
    public function scopeFeatured($query)
    {
        return $query->where('featured', true);
    }

    /** Vrai si un visuel a réellement été déposé pour ce projet. */
    public function getHasImageAttribute(): bool
    {
        return $this->image_path && Storage::disk('public')->exists($this->image_path);
    }

    /** URL de l'image : fichier uploadé, sinon visuel neutre local (aucun service externe). */
    public function getImageAttribute(): string
    {
        if ($this->has_image) {
            return Storage::disk('public')->url($this->image_path);
        }

        return asset(self::PLACEHOLDER_IMAGE);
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
