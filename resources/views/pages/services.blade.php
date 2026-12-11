@extends('layouts.app')

@section('title', 'Nos Prestations — IMPAKT STUDIO')
@section('meta_description', 'Découvrez les prestations IMPAKT STUDIO en Martinique : branding & identité, production vidéo, web design et stratégie digitale sur mesure.')

@section('content')
<section class="services-section py-5 position-relative overflow-hidden">
    <!-- Éléments décoratifs de fond -->
    <div class="position-absolute top-0 start-0 w-100 h-100">
        <div class="service-bg-shape shape-1"></div>
        <div class="service-bg-shape shape-2"></div>
    </div>

    <div class="container position-relative">
        <div class="text-center mb-5">
            <p class="font-hand text-yellow fs-2 reveal">Ce que nous faisons</p>
            <h1 class="display-4 text-white mb-4 reveal">Nos <span class="text-yellow">Expertises</span></h1>
            <p class="text-white-50 fs-5 reveal">Des solutions créatives sur mesure pour propulser votre marque</p>
        </div>

        {{-- Cartes générées depuis config/prestations.php --}}
        <div class="row g-4 g-lg-5">
            @foreach($prestations as $slug => $prestation)
                @php($isExternal = !empty($prestation['external_url']))
                <div class="col-lg-4 col-md-6">
                    <div class="service-card reveal {{ $loop->index ? 'reveal-d'.min($loop->index, 5) : '' }}">
                        <div class="service-icon-bg">
                            <span class="service-number">{{ str_pad($loop->iteration, 2, '0', STR_PAD_LEFT) }}</span>
                            <i class="bi {{ $prestation['icon'] }}" aria-hidden="true"></i>
                        </div>
                        <div class="service-content">
                            <h2 class="h4 text-white">{{ $prestation['title'] }}</h2>
                            <p class="text-white-50">{{ $prestation['short'] }}</p>
                            @if(!empty($prestation['partner']))
                                <p class="font-hand text-yellow fs-3 mb-3">
                                    by
                                    <a href="{{ $prestation['external_url'] }}" target="_blank" rel="noopener" style="text-decoration: none; font-family: 'Special Elite', cursive;">
                                        <span style="color: #007bff;">NJIEZM</span><span style="color: #ffc107;">.FR</span>
                                    </a>
                                </p>
                            @endif
                            <a href="{{ \App\Support\Agency::prestationUrl($slug, $prestation) }}" class="service-link hover-target"
                               @if($isExternal) target="_blank" rel="noopener" @endif>
                                <span>Explorer<span class="visually-hidden"> : {{ $prestation['title'] }}</span></span>
                                <i class="bi bi-arrow-right-short" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>

        <!-- CTA Section -->
<div class="text-center mt-5 pt-5 reveal">
    <p class="font-hand text-yellow fs-3 mb-5 px-3">
        Prêt à passer à la vitesse supérieure ?
    </p>

    <a href="{{ route('contact') }}" 
       class="btn-impakt hover-target"
       style="text-decoration: none;">
       Démarrons votre projet
    </a>
</div>
    </div>
</section>
@endsection

@push('styles')
<style>
/* Styles pour la section Services */
.services-section {
    background: linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%);
}

.service-card {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 20px;
    padding: 2.5rem 2rem;
    height: 100%;
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    backdrop-filter: blur(5px);
}

.service-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, transparent, var(--c-yellow), transparent);
    transform: translateX(-100%);
    transition: transform 0.6s ease;
}

.service-card:hover::before {
    transform: translateX(100%);
}

.service-card:hover {
    transform: translateY(-15px);
    background: rgba(255, 207, 28, 0.05);
    border-color: rgba(255, 207, 28, 0.2);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.service-icon-bg {
    width: 80px;
    height: 80px;
    background: rgba(255, 207, 28, 0.1);
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    margin-bottom: 1.5rem;
    transition: all 0.4s ease;
}

.service-card:hover .service-icon-bg {
    background: var(--c-yellow);
    transform: rotate(5deg) scale(1.1);
}

.service-icon-bg i {
    font-size: 2rem;
    color: var(--c-yellow);
    transition: all 0.4s ease;
    z-index: 2;
}

.service-card:hover .service-icon-bg i {
    color: var(--c-black);
    transform: rotate(-5deg);
}

.service-number {
    position: absolute;
    top: -5px;
    right: -5px;
    background: var(--c-dark-grey);
    color: rgba(255, 207, 28, 0.5);
    font-family: var(--f-heading);
    font-weight: 900;
    font-size: 0.8rem;
    width: 25px;
    height: 25px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255, 207, 28, 0.2);
}

.service-content h2 {
    font-family: var(--f-heading);
    font-weight: 700;
    font-size: 1.4rem;
    margin-bottom: 1rem;
    transition: color 0.3s ease;
}

.service-card:hover .service-content h2 {
    color: var(--c-yellow);
}

.service-content p {
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
}

.service-link {
    display: inline-flex;
    align-items: center;
    color: var(--c-yellow);
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
    opacity: 0;
    transform: translateX(-10px);
    transition: all 0.3s ease;
}

.service-card:hover .service-link {
    opacity: 1;
    transform: translateX(0);
}

.service-link i {
    font-size: 1.2rem;
    margin-left: 5px;
    transition: transform 0.3s ease;
}

.service-link:hover i {
    transform: translateX(5px);
}

/* Formes de fond animées */
.service-bg-shape {
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    opacity: 0.15;
    z-index: 0;
}

.shape-1 {
    width: 400px;
    height: 400px;
    background: var(--c-yellow);
    top: -200px;
    right: -100px;
    animation: float 20s infinite ease-in-out;
}

.shape-2 {
    width: 300px;
    height: 300px;
    background: var(--c-yellow);
    bottom: -150px;
    left: -50px;
    animation: float 15s infinite ease-in-out reverse;
}

/* Responsive */
@media (max-width: 768px) {
    .service-card {
        padding: 2rem 1.5rem;
    }
    
    .service-icon-bg {
        width: 70px;
        height: 70px;
    }
    
    .service-icon-bg i {
        font-size: 1.8rem;
    }
}
</style>
@endpush
