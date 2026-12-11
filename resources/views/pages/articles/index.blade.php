@extends('layouts.app')

@section('title', 'Actualités — '.config('agency.name'))
@section('meta_description', "Les actualités d'IMPAKT STUDIO, agence de communication en Martinique : projets, coulisses et conseils en communication digitale.")

@section('content')
<section class="articles-section py-5">
    <div class="container py-4">
        <div class="text-center mb-5">
            <p class="font-hand text-yellow fs-2 reveal">Le journal de l'agence</p>
            <h1 class="display-4 text-white reveal">Nos <span class="text-yellow">actualités</span></h1>
        </div>

        @if($articles->isEmpty())
            <p class="text-center text-white-50 fs-5">Aucun article pour le moment. Revenez bientôt !</p>
        @else
            <div class="row g-4">
                @foreach($articles as $article)
                    <div class="col-md-6 col-lg-4">
                        <article class="article-card h-100 reveal">
                            <a href="{{ route('articles.show', $article->slug) }}" class="article-card-media" tabindex="-1" aria-hidden="true">
                                @if($article->image)
                                    <img src="{{ $article->image }}" alt="" loading="lazy">
                                @else
                                    <span class="article-card-placeholder"><i class="bi bi-newspaper"></i></span>
                                @endif
                            </a>
                            <div class="p-4">
                                <time datetime="{{ $article->published_at->toDateString() }}" class="text-yellow small">
                                    {{ $article->published_at->copy()->setTimezone(config('agency.timezone'))->locale('fr')->translatedFormat('j F Y') }}
                                </time>
                                <h2 class="h5 text-white mt-2">
                                    <a href="{{ route('articles.show', $article->slug) }}" class="text-white text-decoration-none stretched-link-title">{{ $article->title }}</a>
                                </h2>
                                <p class="text-white-50 mb-0">{{ $article->summary }}</p>
                            </div>
                        </article>
                    </div>
                @endforeach
            </div>

            <div class="mt-5 d-flex justify-content-center">{{ $articles->links() }}</div>
        @endif
    </div>
</section>
@endsection

@push('styles')
<style>
.articles-section { background: linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%); min-height: 70vh; }
.article-card {
    background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.07);
    border-radius: 18px; overflow: hidden; transition: transform .3s ease, border-color .3s ease;
}
.article-card:hover, .article-card:focus-within { transform: translateY(-6px); border-color: var(--c-yellow); }
.article-card-media img, .article-card-placeholder { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }
.article-card-placeholder {
    display: flex; align-items: center; justify-content: center; font-size: 3rem; color: var(--c-yellow);
    background: radial-gradient(circle at 70% 30%, rgba(255,207,28,.18), transparent 60%), #111;
}
</style>
@endpush
