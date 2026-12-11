@extends('layouts.app')

@section('title', $article->title.' — Actualités '.config('agency.name'))
@section('meta_description', \Illuminate\Support\Str::limit($article->summary, 155))
@section('og_type', 'article')
@if($article->image)
    @section('og_image', $article->image)
@endif

@push('jsonld')
{{-- Données structurées : article et fil d'Ariane --}}
<script type="application/ld+json">
{!! json_encode(array_filter([
    '@context' => 'https://schema.org',
    '@type' => 'Article',
    'headline' => \Illuminate\Support\Str::limit($article->title, 110, ''),
    'description' => $article->summary,
    'image' => $article->image ? [$article->image] : null,
    'datePublished' => $article->published_at->toIso8601String(),
    'dateModified' => optional($article->updated_at)->toIso8601String(),
    'mainEntityOfPage' => route('articles.show', $article->slug),
    'author' => ['@type' => 'Organization', 'name' => config('agency.name'), 'url' => url('/')],
    'publisher' => [
        '@type' => 'Organization',
        'name' => config('agency.name'),
        'logo' => ['@type' => 'ImageObject', 'url' => asset('images/logo.png')],
    ],
]), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}
</script>
<script type="application/ld+json">
{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'BreadcrumbList',
    'itemListElement' => [
        ['@type' => 'ListItem', 'position' => 1, 'name' => 'Accueil', 'item' => route('home')],
        ['@type' => 'ListItem', 'position' => 2, 'name' => 'Actualités', 'item' => route('articles.index')],
        ['@type' => 'ListItem', 'position' => 3, 'name' => $article->title, 'item' => route('articles.show', $article->slug)],
    ],
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}
</script>
@endpush

@section('content')
<article class="article-detail py-5">
    <div class="container py-4" style="max-width: 860px;">
        <nav aria-label="Fil d'ariane" class="mb-4">
            <ol class="breadcrumb small">
                <li class="breadcrumb-item"><a href="{{ route('home') }}" class="text-white-50 text-decoration-none">Accueil</a></li>
                <li class="breadcrumb-item"><a href="{{ route('articles.index') }}" class="text-white-50 text-decoration-none">Actualités</a></li>
                <li class="breadcrumb-item active text-yellow" aria-current="page">{{ $article->title }}</li>
            </ol>
        </nav>

        <header class="mb-4">
            <time datetime="{{ $article->published_at->toDateString() }}" class="text-yellow">
                {{ $article->published_at->copy()->setTimezone(config('agency.timezone'))->locale('fr')->translatedFormat('j F Y') }}
            </time>
            <h1 class="display-5 text-white mt-2">{{ $article->title }}</h1>
            @if($article->excerpt)
                <p class="fs-5 text-white-50">{{ $article->excerpt }}</p>
            @endif
        </header>

        @if($article->image)
            <img src="{{ $article->image }}" alt="" class="w-100 rounded-4 mb-5">
        @endif

        {{-- Contenu Markdown converti en HTML (HTML brut retiré, liens dangereux refusés) --}}
        <div class="article-content">
            {!! $article->content_html !!}
        </div>

        <div class="article-cta mt-5 p-4 rounded-4 text-center">
            <p class="text-white mb-3">Un projet de communication en tête ?</p>
            <a href="{{ route('contact') }}" class="btn-impakt hover-target">Parlons-en</a>
        </div>

        @if($others->isNotEmpty())
            <h2 class="h4 text-white mt-5 mb-3">À lire aussi</h2>
            <ul class="list-unstyled">
                @foreach($others as $other)
                    <li class="mb-2"><a href="{{ route('articles.show', $other->slug) }}" class="text-yellow text-decoration-none">{{ $other->title }}</a></li>
                @endforeach
            </ul>
        @endif

        <div class="text-center mt-5">
            <a href="{{ route('articles.index') }}" class="text-yellow text-decoration-none"><i class="bi bi-arrow-left me-2" aria-hidden="true"></i>Toutes les actualités</a>
        </div>
    </div>
</article>
@endsection

@push('styles')
<style>
.article-detail { background: linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%); min-height: 70vh; }
.article-content { color: #dcdcdc; font-size: 1.08rem; line-height: 1.85; }
.article-content h2, .article-content h3 { color: #fff; margin-top: 2rem; }
.article-content a { color: var(--c-yellow); }
.article-content img { max-width: 100%; height: auto; border-radius: 12px; }
.article-content blockquote { border-left: 3px solid var(--c-yellow); padding-left: 1rem; color: #bbb; }
.article-cta { background: rgba(255,207,28,.06); border: 1px solid rgba(255,207,28,.25); }
.breadcrumb-item + .breadcrumb-item::before { color: #666; }
</style>
@endpush
