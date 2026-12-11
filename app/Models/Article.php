<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Article extends Model
{
    protected $fillable = [
        'title', 'slug', 'excerpt', 'content', 'image_path', 'published_at',
    ];

    protected $casts = [
        'published_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(function (Article $article) {
            if (empty($article->slug)) {
                $article->slug = static::uniqueSlug($article->title);
            }
        });
    }

    public static function uniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'article';
        $slug = $base;
        $i = 2;
        while (static::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = $base.'-'.$i++;
        }

        return $slug;
    }

    /** Articles publiés : date de publication renseignée et déjà passée. */
    public function scopePublished($query)
    {
        return $query->whereNotNull('published_at')->where('published_at', '<=', now());
    }

    public function getIsPublishedAttribute(): bool
    {
        return $this->published_at !== null && $this->published_at->lte(now());
    }

    public function getHasImageAttribute(): bool
    {
        return $this->image_path && Storage::disk('public')->exists($this->image_path);
    }

    /** URL du visuel, ou null s'il n'y en a pas (la vue affiche alors un fond neutre). */
    public function getImageAttribute(): ?string
    {
        return $this->has_image ? Storage::disk('public')->url($this->image_path) : null;
    }

    /**
     * Contenu converti en HTML.
     * Le texte est saisi en Markdown simple ; tout HTML brut est retiré et les
     * liens dangereux (javascript:…) sont refusés.
     */
    public function getContentHtmlAttribute(): string
    {
        return Str::markdown((string) $this->content, [
            'html_input'         => 'strip',
            'allow_unsafe_links' => false,
        ]);
    }

    /** Résumé : extrait saisi, sinon début du contenu. */
    public function getSummaryAttribute(): string
    {
        return $this->excerpt ?: Str::limit(trim(strip_tags($this->content_html)), 160);
    }
}
