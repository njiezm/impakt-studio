@extends('layouts.app')

@section('title', $prestation['title'].' en Martinique — '.config('agency.name'))
@section('meta_description', $prestation['meta_description'] ?? $prestation['short'])

@php
    $contactUrl = route('contact', ['type' => $prestation['contact_type'] ?? 'other']);
    $priceFrom = $prestation['price_from'] ?? null;
@endphp

@push('jsonld')
{{-- Données structurées : prestation, questions fréquentes et fil d'Ariane --}}
<script type="application/ld+json">
{!! json_encode(array_filter([
    '@context' => 'https://schema.org',
    '@type' => 'Service',
    'name' => $prestation['title'],
    'serviceType' => $prestation['title'],
    'description' => $prestation['meta_description'] ?? $prestation['short'],
    'url' => route('services.show', $slug),
    'areaServed' => ['@type' => 'Place', 'name' => 'Martinique'],
    'provider' => [
        '@type' => 'ProfessionalService',
        'name' => config('agency.name'),
        'url' => url('/'),
        'telephone' => config('agency.phone_e164'),
    ],
    'offers' => $priceFrom ? [
        '@type' => 'Offer',
        'priceCurrency' => 'EUR',
        'priceSpecification' => ['@type' => 'PriceSpecification', 'minPrice' => $priceFrom, 'priceCurrency' => 'EUR'],
    ] : null,
]), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}
</script>
@if(!empty($prestation['faq']))
<script type="application/ld+json">
{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'FAQPage',
    'mainEntity' => collect($prestation['faq'])->map(fn ($item) => [
        '@type' => 'Question',
        'name' => $item['q'],
        'acceptedAnswer' => ['@type' => 'Answer', 'text' => $item['a']],
    ])->values()->all(),
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}
</script>
@endif
<script type="application/ld+json">
{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'BreadcrumbList',
    'itemListElement' => [
        ['@type' => 'ListItem', 'position' => 1, 'name' => 'Accueil', 'item' => route('home')],
        ['@type' => 'ListItem', 'position' => 2, 'name' => 'Prestations', 'item' => route('services')],
        ['@type' => 'ListItem', 'position' => 3, 'name' => $prestation['title'], 'item' => route('services.show', $slug)],
    ],
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}
</script>
@endpush

@section('content')
<!-- En-tête de la prestation -->
<section class="prestation-hero py-5 position-relative overflow-hidden">
    <div class="prestation-shape" aria-hidden="true"></div>
    <div class="container py-4 position-relative">
        <nav aria-label="Fil d'ariane" class="mb-4 reveal">
            <ol class="breadcrumb small">
                <li class="breadcrumb-item"><a href="{{ route('home') }}" class="text-white-50 text-decoration-none">Accueil</a></li>
                <li class="breadcrumb-item"><a href="{{ route('services') }}" class="text-white-50 text-decoration-none">Prestations</a></li>
                <li class="breadcrumb-item active text-yellow" aria-current="page">{{ $prestation['title'] }}</li>
            </ol>
        </nav>

        <div class="row g-5 align-items-center">
            <div class="col-lg-8">
                <p class="font-hand text-yellow fs-2 mb-2 reveal">{{ $prestation['tagline'] ?? 'Nos prestations' }}</p>
                <h1 class="display-3 text-white mb-4 reveal">{{ $prestation['title'] }}</h1>
                <div class="reveal">
                    @foreach($prestation['intro'] ?? [] as $paragraph)
                        <p class="text-white-50 fs-5">{{ $paragraph }}</p>
                    @endforeach
                </div>
                @if($priceFrom)
                    <p class="prestation-price reveal mt-3 mb-0">À partir de <strong>{{ number_format($priceFrom, 0, ',', ' ') }} €</strong></p>
                @endif
                <div class="d-flex flex-wrap gap-3 mt-4 reveal">
                    <a href="{{ $contactUrl }}" class="btn-impakt hover-target">Demander un devis gratuit</a>
                    @if(config('agency.booking_url'))
                        <a href="{{ config('agency.booking_url') }}" class="btn-impakt hover-target" target="_blank" rel="noopener">
                            <i class="bi bi-calendar-check me-2" aria-hidden="true"></i>Prendre rendez-vous
                        </a>
                    @endif
                </div>
            </div>
            <div class="col-lg-4 d-none d-lg-flex justify-content-center reveal">
                <span class="prestation-icon" aria-hidden="true"><i class="bi {{ $prestation['icon'] }}"></i></span>
            </div>
        </div>
    </div>
</section>

<!-- Livrables -->
@if(!empty($prestation['deliverables']))
<section class="py-5 prestation-section">
    <div class="container py-4">
        <h2 class="display-6 text-white mb-4 reveal">Ce que nous <span class="text-yellow">réalisons</span></h2>
        <ul class="row g-3 list-unstyled mb-0">
            @foreach($prestation['deliverables'] as $deliverable)
                <li class="col-md-6 reveal">
                    <div class="deliverable-item">
                        <i class="bi bi-check2-circle text-yellow me-2" aria-hidden="true"></i>{{ $deliverable }}
                    </div>
                </li>
            @endforeach
        </ul>
    </div>
</section>
@endif

<!-- Déroulé -->
@if(!empty($prestation['steps']))
<section class="py-5 prestation-section-alt">
    <div class="container py-4">
        <h2 class="display-6 text-white mb-5 reveal">Comment ça <span class="text-yellow">se passe</span></h2>
        <ol class="row g-4 list-unstyled mb-0">
            @foreach($prestation['steps'] as $step)
                <li class="col-md-6 col-lg-3 reveal reveal-d{{ $loop->iteration }}">
                    <div class="step-card h-100">
                        <span class="step-number" aria-hidden="true">{{ str_pad($loop->iteration, 2, '0', STR_PAD_LEFT) }}</span>
                        <h3 class="h5 text-white mt-3">{{ $step['title'] }}</h3>
                        <p class="text-white-50 mb-0">{{ $step['text'] }}</p>
                    </div>
                </li>
            @endforeach
        </ol>
    </div>
</section>
@endif

<!-- Réalisations liées -->
@if($projects->isNotEmpty())
<section class="py-5 prestation-section">
    <div class="container py-4">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
            <h2 class="display-6 text-white mb-0 reveal">Quelques <span class="text-yellow">réalisations</span></h2>
            <a href="{{ route('portfolio') }}" class="text-yellow text-decoration-none reveal">Toutes nos réalisations <i class="bi bi-arrow-right" aria-hidden="true"></i></a>
        </div>
        <div class="row g-4">
            @foreach($projects as $project)
                <div class="col-md-4 reveal">
                    <a href="{{ route('portfolio.show', $project->slug) }}" class="related-card d-block">
                        <img src="{{ $project->image }}" alt="{{ $project->has_image ? $project->title : '' }}" loading="lazy">
                        <div class="p-3">
                            <h3 class="h5 text-white mb-0">{{ $project->title }}</h3>
                            @if($project->excerpt)<small class="text-white-50">{{ $project->excerpt }}</small>@endif
                        </div>
                    </a>
                </div>
            @endforeach
        </div>
    </div>
</section>
@endif

<!-- Questions fréquentes -->
@if(!empty($prestation['faq']))
<section class="py-5 prestation-section-alt">
    <div class="container py-4">
        <h2 class="display-6 text-white mb-4 reveal">Questions <span class="text-yellow">fréquentes</span></h2>
        <div class="faq-list" style="max-width: 900px;">
            @foreach($prestation['faq'] as $item)
                <details class="faq-item reveal" @if($loop->first) open @endif>
                    <summary><h3 class="h6 d-inline mb-0">{{ $item['q'] }}</h3></summary>
                    <p class="text-white-50 mb-0 mt-3">{{ $item['a'] }}</p>
                </details>
            @endforeach
        </div>
    </div>
</section>
@endif

<!-- Appel à l'action -->
<section class="py-5 text-center prestation-cta">
    <div class="container py-5 reveal">
        <p class="font-hand text-yellow fs-2 mb-2">Parlons de votre projet</p>
        <h2 class="display-5 text-white mb-4">{{ $prestation['title'] }} : demandez votre devis</h2>
        <p class="text-white-50 fs-5 mb-4">Le devis est gratuit et détaillé. Le type de prestation est déjà sélectionné dans le formulaire.</p>
        <a href="{{ $contactUrl }}" class="btn-impakt hover-target">Demander un devis gratuit</a>
    </div>
</section>

<!-- Autres prestations -->
<section class="py-5 prestation-section">
    <div class="container py-4">
        <h2 class="h4 text-white mb-4">Nos autres prestations</h2>
        <div class="d-flex flex-wrap gap-2">
            @foreach($others as $otherSlug => $other)
                @php($isExternal = !empty($other['external_url']))
                <a href="{{ \App\Support\Agency::prestationUrl($otherSlug, $other) }}" class="chip-link hover-target" @if($isExternal) target="_blank" rel="noopener" @endif>
                    <i class="bi {{ $other['icon'] }} me-1" aria-hidden="true"></i>{{ $other['title'] }}
                </a>
            @endforeach
        </div>
    </div>
</section>
@endsection

@push('styles')
<style>
.prestation-hero { background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%); }
.prestation-shape {
    position: absolute; width: 420px; height: 420px; top: -160px; right: -120px;
    background: var(--c-yellow); border-radius: 50%; filter: blur(80px); opacity: .12;
    animation: float 20s infinite ease-in-out;
}
.prestation-icon {
    width: 220px; height: 220px; border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
    background: rgba(255, 207, 28, .1); border: 1px solid rgba(255, 207, 28, .3);
    color: var(--c-yellow); font-size: 6rem;
    display: flex; align-items: center; justify-content: center;
    animation: pulse 6s infinite alternate;
}
.prestation-price { color: var(--c-text-light); font-size: 1.2rem; }
.prestation-price strong { color: var(--c-yellow); }
.prestation-section { background: #0a0a0a; }
.prestation-section-alt { background: var(--c-dark-grey); }
.prestation-cta { background: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%); border-top: 1px solid rgba(255,207,28,.15); }
.deliverable-item {
    background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07);
    border-radius: 14px; padding: 1rem 1.2rem; color: #e6e6e6; height: 100%;
}
.step-card {
    background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07);
    border-radius: 18px; padding: 1.6rem;
}
.step-number {
    font-family: var(--f-heading); font-weight: 700; font-size: 1.1rem;
    color: var(--c-black); background: var(--c-yellow);
    width: 44px; height: 44px; border-radius: 50%;
    display: inline-flex; align-items: center; justify-content: center;
}
.faq-item {
    background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.08);
    border-radius: 14px; padding: 1.1rem 1.3rem; margin-bottom: .8rem;
}
.faq-item summary { cursor: pointer; color: #fff; list-style: none; display: flex; justify-content: space-between; gap: 1rem; }
.faq-item summary::-webkit-details-marker { display: none; }
.faq-item summary::after { content: '+'; color: var(--c-yellow); font-weight: 700; font-size: 1.3rem; line-height: 1; }
.faq-item[open] summary::after { content: '−'; }
.faq-item summary h3 { font-family: var(--f-heading); font-weight: 600; font-size: 1.05rem; }
.related-card {
    background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.06);
    border-radius: 15px; overflow: hidden; text-decoration: none; transition: all .3s ease;
}
.related-card:hover { transform: translateY(-6px); border-color: var(--c-yellow); }
.related-card img { width: 100%; height: 200px; object-fit: cover; }
.chip-link {
    background: rgba(255,207,28,.08); border: 1px solid rgba(255,207,28,.35); color: var(--c-yellow);
    padding: .5rem 1.1rem; border-radius: 50px; text-decoration: none; font-weight: 600; font-size: .9rem;
}
.chip-link:hover { background: var(--c-yellow); color: var(--c-black); }
.breadcrumb-item + .breadcrumb-item::before { color: #666; }
</style>
@endpush
