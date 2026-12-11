@extends('layouts.app')

@section('title', "L'Agence — IMPAKT STUDIO")
@section('meta_description', "Rencontrez IMPAKT STUDIO, agence de communication digitale en Martinique. Notre vision, notre équipe et notre approche créative au service de votre marque.")

@section('content')
@php($years = $stats['years'] ?? null)
<!-- Section Histoire et Mission -->
<section class="about-hero pt-5 pb-5 position-relative overflow-hidden">
    <!-- Éléments décoratifs de fond -->
    <div class="position-absolute top-0 start-0 w-100 h-100" aria-hidden="true">
        <div class="about-bg-shape shape-1"></div>
        <div class="about-bg-shape shape-2"></div>
    </div>

    <div class="container position-relative">
        <div class="row g-5 align-items-center">
            <div class="col-lg-6">
                <div class="about-content">
                    <p class="font-hand text-yellow fs-2 reveal">Notre histoire</p>
                    <h1 class="display-3 text-white mb-4 reveal">L'<span class="text-yellow">Agence</span></h1>
                    <div class="text-white-50 mb-4 reveal">
                        <p class="fs-5">
                            Fondée le 25 décembre 2024, IMPAKT STUDIO est née d'une passion simple : créer des expériences
                            digitales qui marquent les esprits et génèrent des résultats.
                        </p>
                        <p>
                            Basée en Martinique, notre équipe créative combine expertise locale et vision globale
                            pour aider les marques à se démarquer dans un monde numérique saturé.
                        </p>
                    </div>
                    <div class="d-flex gap-3 flex-wrap reveal">
                        <a href="{{ route('portfolio') }}" class="btn-impakt hover-target" style="text-decoration: none;">Nos Projets</a>
                        <a href="{{ route('contact') }}" class="btn-impakt hover-target" style="text-decoration: none;">Nous Contacter</a>
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="about-visual position-relative reveal">
                    <div class="about-image-composition">
                        <img src="{{ asset('images/jien.webp') }}" alt="Jie'n Zamon, fondatrice et directrice créative d'IMPAKT STUDIO" class="img-main">
                        {{-- Formes décoratives (auparavant : la même photo répétée deux fois) --}}
                        <span class="img-sub img-sub-1" aria-hidden="true"></span>
                        <span class="img-sub img-sub-2" aria-hidden="true"></span>
                        @if($years)
                            <div class="experience-badge">
                                <span class="number">{{ $years['value'] }}{{ $years['suffix'] }}</span>
                                <span class="text">{{ $years['label'] }}</span>
                            </div>
                        @endif
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Section Nos Valeurs -->
<section class="values-section py-5">
    <div class="container">
        <div class="text-center mb-5">
            <p class="font-hand text-yellow fs-2 reveal">Ce qui nous guide</p>
            <h2 class="display-4 text-white mb-4 reveal">Nos <span class="text-yellow">Valeurs</span></h2>
        </div>

        <div class="row g-4">
            <div class="col-lg-3 col-md-6">
                <div class="value-card text-center reveal">
                    <div class="value-icon" aria-hidden="true">
                        <i class="bi bi-lightbulb"></i>
                    </div>
                    <h3 class="h4 text-white mt-3">Créativité</h3>
                    <p class="text-white-50">Pousser les limites pour créer des designs uniques et mémorables.</p>
                </div>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="value-card text-center reveal reveal-d1">
                    <div class="value-icon" aria-hidden="true">
                        <i class="bi bi-award"></i>
                    </div>
                    <h3 class="h4 text-white mt-3">Excellence</h3>
                    <p class="text-white-50">Un souci du détail dans chaque projet pour garantir une qualité irréprochable.</p>
                </div>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="value-card text-center reveal reveal-d2">
                    <div class="value-icon" aria-hidden="true">
                        <i class="bi bi-people"></i>
                    </div>
                    <h3 class="h4 text-white mt-3">Collaboration</h3>
                    <p class="text-white-50">Travailler main dans la main avec nos clients pour atteindre leurs objectifs.</p>
                </div>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="value-card text-center reveal reveal-d3">
                    <div class="value-icon" aria-hidden="true">
                        <i class="bi bi-graph-up-arrow"></i>
                    </div>
                    <h3 class="h4 text-white mt-3">Impact</h3>
                    <p class="text-white-50">Créer des solutions qui génèrent des résultats mesurables et durables.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Section Équipe (config/agency.php > team) -->
<section class="team-section py-5 position-relative">
    <div class="container">
        <div class="text-center mb-5">
            <p class="font-hand text-yellow fs-2 reveal">Les talents derrière l'impact</p>
            <h2 class="display-4 text-white mb-4 reveal">Notre <span class="text-yellow">Équipe</span></h2>
        </div>

        <div class="row g-4 justify-content-center">
            @foreach($team as $member)
                @php($hasPhoto = !empty($member['photo']) && is_file(public_path($member['photo'])))
                <div class="col-lg-3 col-md-6">
                    <div class="team-member reveal {{ $loop->index ? 'reveal-d'.$loop->index : '' }}">
                        <div class="member-img-wrapper">
                            @if($hasPhoto)
                                <img src="{{ asset($member['photo']) }}" alt="{{ $member['name'] }}, {{ $member['role'] }}" class="member-img" loading="lazy">
                            @else
                                {{-- Pas encore de photo : initiales aux couleurs du site --}}
                                <div class="member-img member-initials" aria-hidden="true">{{ \App\Support\Agency::initials($member['name']) }}</div>
                            @endif
                            <div class="member-overlay">
                                <div class="member-social">
                                    @forelse($member['links'] ?? [] as $link)
                                        @php($isExternal = str_starts_with($link['url'], 'http'))
                                        <a href="{{ $isExternal ? $link['url'] : url($link['url']) }}" @if($isExternal) target="_blank" rel="noopener" @endif aria-label="{{ $link['label'] }} — {{ $member['name'] }}"><i class="bi {{ $link['icon'] }}" aria-hidden="true"></i></a>
                                    @empty
                                        @if(!empty($member['icon']))
                                            <span class="member-role-icon" aria-hidden="true"><i class="bi {{ $member['icon'] }}"></i></span>
                                        @endif
                                    @endforelse
                                </div>
                            </div>
                        </div>
                        <div class="member-info text-center mt-3">
                            <h3 class="h5 text-white">{{ $member['name'] }}</h3>
                            <p class="text-yellow">{{ $member['role'] }}</p>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>

        <!-- Recrutement (config/agency.php > recruitment.offers) -->
        <div class="join-team reveal mt-5">
            @if(empty($offers))
                <div class="join-team-inner">
                    <div>
                        <p class="font-hand text-yellow fs-3 mb-1">Envie de nous rejoindre ?</p>
                        <h2 class="h3 text-white mb-1">Pas d'offre ouverte en ce moment</h2>
                        <p class="text-white-50 mb-0">Envoyez-nous une candidature spontanée : présentez-vous et montrez-nous votre travail.</p>
                    </div>
                    <a href="{{ route('contact', ['type' => 'other', 'sujet' => 'Candidature spontanée']) }}" class="btn-impakt hover-target">Candidature spontanée</a>
                </div>
            @else
                <p class="font-hand text-yellow fs-3 mb-1">On recrute !</p>
                <h2 class="h3 text-white mb-4">Nos offres en cours</h2>
                <ul class="list-unstyled mb-0">
                    @foreach($offers as $offer)
                        <li class="join-offer">
                            <div>
                                <strong class="text-white">{{ $offer['title'] }}</strong>
                                @if(!empty($offer['type']))<span class="badge bg-warning text-dark ms-2">{{ $offer['type'] }}</span>@endif
                            </div>
                            <a href="{{ !empty($offer['url']) ? $offer['url'] : route('contact', ['type' => 'other', 'sujet' => 'Candidature : '.$offer['title']]) }}"
                               class="text-yellow text-decoration-none fw-semibold hover-target"
                               @if(!empty($offer['url'])) target="_blank" rel="noopener" @endif>
                                Postuler <i class="bi bi-arrow-right" aria-hidden="true"></i>
                            </a>
                        </li>
                    @endforeach
                </ul>
                <p class="text-white-50 small mt-3 mb-0">
                    Aucune offre ne vous correspond ?
                    <a href="{{ route('contact', ['type' => 'other', 'sujet' => 'Candidature spontanée']) }}" class="text-yellow">Envoyez une candidature spontanée</a>.
                </p>
            @endif
        </div>
    </div>
</section>

<!-- Section CTA -->
<section class="cta-section py-5 text-center">
    <div class="container">
        <div class="cta-wrapper reveal">
            <h2 class="display-4 text-white mb-4">Prêt à créer un <span class="text-yellow">impact</span> ?</h2>
            <p class="text-white-50 fs-5 mb-4">Discutons de votre prochain projet et transformons vos idées en réalité.</p>
            <a href="{{ route('contact') }}" class="btn-impakt hover-target">Démarrer un projet</a>
        </div>
    </div>
</section>
@endsection

@push('styles')
<style>
/* Section Histoire */
.about-hero {
    background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
}

.about-bg-shape {
    position: absolute;
    border-radius: 50%;
    filter: blur(70px);
    opacity: 0.08;
    animation: float 25s infinite ease-in-out;
}

.shape-1 {
    width: 500px;
    height: 500px;
    background: var(--c-yellow);
    top: -250px;
    right: -150px;
}

.shape-2 {
    width: 400px;
    height: 400px;
    background: var(--c-yellow);
    bottom: -200px;
    left: -100px;
    animation-delay: -10s;
}

/* Composition d'images */
.about-visual {
    perspective: 1000px;
}

.about-image-composition {
    position: relative;
    width: 100%;
    max-width: 500px;
    margin: 0 auto;
}

.about-image-composition .img-main {
    width: 80%;
    height: auto;
    border-radius: 20px;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
    display: block;
    margin-left: auto;
    margin-right: auto;
}

.about-image-composition .img-sub {
    position: absolute;
    display: block;
    aspect-ratio: 1 / 1;
    border-radius: 15px;
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
    border: 4px solid var(--c-dark);
    background: linear-gradient(135deg, var(--c-yellow), #ffb300);
}
.about-image-composition .img-sub-2 {
    background: var(--c-dark-grey);
    border-color: var(--c-yellow);
}

/* Formes décoratives */
.img-sub-1 {
    width: 30%;
    top: -10%;
    left: 0;
    transform: rotate(-15deg);
}

.img-sub-2 {
    width: 25%;
    bottom: 0;
    right: 0;
    transform: rotate(10deg);
}

.experience-badge {
    position: absolute;
    bottom: -30px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--c-yellow);
    color: var(--c-black);
    padding: 15px 25px;
    border-radius: 50px;
    font-weight: 700;
    font-family: var(--f-heading);
    box-shadow: 0 10px 30px rgba(255, 207, 28, 0.4);
    text-align: center;
}

.experience-badge .number {
    display: block;
    font-size: 2rem;
    line-height: 1;
}

.experience-badge .text {
    font-size: 0.9rem;
}

/* Section Valeurs */
.values-section {
    background: var(--c-dark-grey);
}

.value-card {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 20px;
    padding: 40px 20px;
    transition: all 0.4s ease;
    height: 100%;
}

.value-card:hover {
    transform: translateY(-10px);
    background: rgba(255, 207, 28, 0.05);
    border-color: rgba(255, 207, 28, 0.2);
}

.value-icon {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, var(--c-yellow), #ffb300);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
    font-size: 2rem;
    color: var(--c-black);
    transition: transform 0.3s ease;
}

.value-card:hover .value-icon {
    transform: scale(1.1) rotate(5deg);
}

/* Section Équipe */
.team-section {
    background: linear-gradient(180deg, var(--c-dark-grey) 0%, #0a0a0a 100%);
}

.team-member {
    transition: transform 0.3s ease;
}

.team-member:hover {
    transform: translateY(-10px);
}

.member-img-wrapper {
    position: relative;
    overflow: hidden;
    border-radius: 20px;
    background: var(--c-dark);
}

.member-img {
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
}

.member-img-wrapper:hover .member-img {
    transform: scale(1.1);
}

/* Initiales quand la photo n'est pas encore disponible */
.member-initials {
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%);
    border: 1px solid rgba(255, 207, 28, 0.25);
    border-radius: 20px;
    color: var(--c-yellow);
    font-family: var(--f-heading);
    font-weight: 700;
    font-size: clamp(3rem, 8vw, 5rem);
}

/* Overlay visible au focus clavier et sur écran tactile */
.member-img-wrapper:focus-within .member-overlay { opacity: 1; }
.member-img-wrapper:focus-within .member-social a { transform: translateY(0); }
@media (hover: none) {
    .member-overlay { opacity: 1; }
    .member-social a, .member-role-icon { transform: none; }
}

.member-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 60%);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding-bottom: 20px;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.member-img-wrapper:hover .member-overlay {
    opacity: 1;
}

.member-social {
    display: flex;
    gap: 15px;
}

.member-social a {
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    text-decoration: none;
    transition: all 0.3s ease;
    transform: translateY(20px);
}

.member-img-wrapper:hover .member-social a {
    transform: translateY(0);
}

.member-img-wrapper:hover .member-social a:nth-child(1) { transition-delay: 0.05s; }
.member-img-wrapper:hover .member-social a:nth-child(2) { transition-delay: 0.1s; }
.member-img-wrapper:hover .member-social a:nth-child(3) { transition-delay: 0.15s; }

.member-social a:hover {
    background: var(--c-yellow);
    color: var(--c-black);
}

/* Bloc "On recrute" */
.join-team {
    background: linear-gradient(135deg, rgba(255,207,28,.08), rgba(255,255,255,.02));
    border: 1px solid rgba(255,207,28,.25);
    border-radius: 20px;
    padding: 2rem 2.5rem;
}
.join-team-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    flex-wrap: wrap;
}
.join-team-inner h2, .join-team h2 { font-size: 1.5rem; }
.join-offer {
    display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap;
    padding: .9rem 0; border-bottom: 1px solid rgba(255,255,255,.08);
}
@media (max-width: 767.98px) {
    .join-team { text-align: center; padding: 1.8rem; }
    .join-team-inner { justify-content: center; }
}

/* Icône de rôle (photographes, sans lien) */
.member-role-icon {
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--c-yellow);
    transform: translateY(20px);
    transition: transform 0.3s ease;
}
.member-img-wrapper:hover .member-role-icon {
    transform: translateY(0);
}

/* Section CTA */
.cta-section {
    background: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%);
    position: relative;
    overflow: hidden;
}

.cta-wrapper {
    position: relative;
    z-index: 1;
}

/* Responsive */
@media (max-width: 768px) {
    .about-image-composition .img-sub {
        display: none;
    }
    .experience-badge {
        position: static;
        transform: none;
        margin-top: 20px;
        width: fit-content;
    }
}
</style>
@endpush
