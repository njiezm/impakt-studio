@extends('layouts.app')

@section('title', $project['title'] . ' — Réalisations IMPAKT STUDIO')
@section('meta_description', \Illuminate\Support\Str::limit(strip_tags($project['description']), 155))

@section('content')
<section class="project-detail py-5">
    <div class="container py-4">
        <!-- Fil d'ariane -->
        <nav aria-label="Fil d'ariane" class="mb-4 reveal">
            <ol class="breadcrumb small">
                <li class="breadcrumb-item"><a href="{{ route('home') }}" class="text-white-50 text-decoration-none">Accueil</a></li>
                <li class="breadcrumb-item"><a href="{{ route('portfolio') }}" class="text-white-50 text-decoration-none">Réalisations</a></li>
                <li class="breadcrumb-item active text-yellow" aria-current="page">{{ $project['title'] }}</li>
            </ol>
        </nav>

        <div class="row g-5 align-items-start">
            <div class="col-lg-7 reveal">
                <img src="{{ $project['image'] }}" alt="{{ $project['title'] }}" class="w-100 rounded-4 shadow-lg">
            </div>
            <div class="col-lg-5 reveal">
                <span class="badge bg-warning text-dark mb-3 text-uppercase">{{ $project['category_label'] }}</span>
                <h1 class="display-5 text-white mb-3">{{ $project['title'] }}</h1>
                <p class="text-white-50 fs-5">{{ $project['description'] }}</p>

                <div class="project-meta mt-4">
                    <div class="d-flex justify-content-between border-bottom border-secondary py-2">
                        <span class="text-yellow fw-bold">Client</span>
                        <span class="text-white">{{ $project['client'] }}</span>
                    </div>
                    <div class="d-flex justify-content-between border-bottom border-secondary py-2">
                        <span class="text-yellow fw-bold">Catégorie</span>
                        <span class="text-white">{{ $project['category_label'] }}</span>
                    </div>
                    <div class="d-flex justify-content-between border-bottom border-secondary py-2">
                        <span class="text-yellow fw-bold">Année</span>
                        <span class="text-white">{{ $project['date'] }}</span>
                    </div>
                </div>

                <a href="{{ route('contact') }}" class="btn-impakt hover-target mt-4 d-inline-block" style="text-decoration:none;">Un projet similaire ? Parlons-en</a>
            </div>
        </div>

        <!-- Prestations -->
        @if(!empty($project['services']))
        <div class="row mt-5 pt-4 reveal">
            <div class="col-lg-8">
                <h2 class="h3 text-white mb-4">Ce que nous avons réalisé</h2>
                <div class="d-flex flex-wrap gap-2 mb-4">
                    @foreach($project['services'] as $service)
                        <span class="chip">{{ $service }}</span>
                    @endforeach
                </div>
                @if(!empty($project['result']))
                    <div class="result-box p-4 rounded-4">
                        <i class="bi bi-graph-up-arrow text-yellow fs-3"></i>
                        <p class="text-white mb-0 mt-2">{{ $project['result'] }}</p>
                    </div>
                @endif
            </div>
        </div>
        @endif

        <!-- Galerie -->
        @if(!empty($project->gallery_urls))
        <div class="row mt-5 pt-4">
            <div class="col-12 mb-3"><h2 class="h3 text-white">Galerie</h2></div>
            @foreach($project->gallery_urls as $img)
                <div class="col-md-4 col-6 mb-4 reveal">
                    <a href="{{ $img }}" target="_blank" rel="noopener" class="gallery-thumb d-block">
                        <img src="{{ $img }}" alt="{{ $project->title }}" loading="lazy">
                    </a>
                </div>
            @endforeach
        </div>
        @endif

        <!-- Projets liés -->
        @if($related->isNotEmpty())
        <div class="row mt-5 pt-5">
            <div class="col-12 mb-4">
                <h2 class="h3 text-white">Dans la même catégorie</h2>
            </div>
            @foreach($related as $rel)
                <div class="col-md-4 mb-4 reveal">
                    <a href="{{ route('portfolio.show', $rel['slug']) }}" class="related-card d-block">
                        <img src="{{ $rel['image'] }}" alt="{{ $rel['title'] }}" loading="lazy">
                        <div class="p-3">
                            <h3 class="h5 text-white mb-0">{{ $rel['title'] }}</h3>
                            <small class="text-white-50">{{ $rel['excerpt'] }}</small>
                        </div>
                    </a>
                </div>
            @endforeach
        </div>
        @endif

        <div class="text-center mt-5">
            <a href="{{ route('portfolio') }}" class="text-yellow text-decoration-none"><i class="bi bi-arrow-left me-2"></i>Retour aux réalisations</a>
        </div>
    </div>
</section>
@endsection

@push('styles')
<style>
.project-detail { background: linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%); min-height: 100vh; }
.chip {
    background: rgba(255,207,28,.12);
    border: 1px solid rgba(255,207,28,.4);
    color: var(--c-yellow);
    padding: .4rem 1rem;
    border-radius: 50px;
    font-size: .9rem;
    font-weight: 600;
}
.result-box { background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.08); }
.related-card {
    background: rgba(255,255,255,.02);
    border: 1px solid rgba(255,255,255,.06);
    border-radius: 15px;
    overflow: hidden;
    text-decoration: none;
    transition: all .3s ease;
    display: block;
}
.related-card:hover { transform: translateY(-6px); border-color: var(--c-yellow); }
.related-card img { width: 100%; height: 180px; object-fit: cover; }
.gallery-thumb { border-radius: 12px; overflow: hidden; }
.gallery-thumb img { width: 100%; height: 220px; object-fit: cover; transition: transform .4s ease; }
.gallery-thumb:hover img { transform: scale(1.06); }
.breadcrumb-item + .breadcrumb-item::before { color: #666; }
</style>
@endpush
