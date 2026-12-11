@extends('layouts.app')

@section('title', 'IMPAKT STUDIO — Agence Créative Digitale en Martinique')
@section('meta_description', 'IMPAKT STUDIO, agence créative digitale en Martinique : stratégies disruptives, branding audacieux, production vidéo et web design qui convertit. Parlons de votre projet.')

@section('content')
<!-- Hero Section -->
<section id="hero" class="hero d-flex align-items-center">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-8">
                <div class="hero-content">
                    <p class="font-hand text-yellow fs-2 mb-2 reveal">Une agence pas comme les autres...</p>
                    <h1 class="hero-title text-white mb-4 reveal">
                        <span class="outline">Créons</span> un<br>
                        <strong class="text-yellow">Impakt</strong><br>
                        <span class="outline">Digital.</span>
                    </h1>
                    <p class="fs-5 text-white-50 mb-5 reveal">
                        Stratégies disruptives, branding audacieux et production de contenu qui convertit.
                        Nous sommes l'arme secrète de votre croissance.
                    </p>
                    <div class="hero-buttons reveal">
                        <a href="{{ route('services') }}" class="btn-impakt hover-target">Découvrir ce qu'on fait</a>
                        <span class="font-hand fs-3 text-white ms-4">
                            ou <a href="{{ route('contact') }}" class="text-yellow text-decoration-underline hover-target">parlez-nous !</a>
                        </span>
                    </div>
                </div>
            </div>
            <div class="col-lg-4 d-none d-lg-block reveal text-center">
                <div style="width: 300px; height: 300px; background: var(--c-yellow); border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; animation: pulse 6s infinite alternate; margin: auto; filter: blur(20px); opacity: 0.8;"></div>
            </div>
        </div>
    </div>
</section>

<!-- Video Section -->
<section id="video-section" class="py-5 position-relative overflow-hidden">
    <div class="container py-5">
        <div class="row justify-content-center">
            <div class="col-lg-10">
                <div class="video-container position-relative reveal">
                    <div class="video-header text-center mb-5">
                        <p class="font-hand text-yellow fs-2 mb-3">Notre vision en action</p>
                        <h2 class="display-4 text-white">Créer des expériences qui marquent les esprits</h2>
                    </div>

                    <div class="video-wrapper position-relative rounded-4 overflow-hidden" style="background: var(--c-dark-grey);">
                        {{--
                            Habillage décoratif : lecture automatique, en boucle, sans son
                            et sans contrôles. `muted` et `playsinline` sont indispensables,
                            les navigateurs bloquent tout démarrage automatique sonore.
                        --}}
                        <video id="showreel-video" class="w-100 d-block"
                               poster="{{ asset('images/video-poster.jpg') }}"
                               autoplay muted loop playsinline
                               preload="metadata"
                               disablepictureinpicture
                               aria-label="Habillage animé IMPAKT STUDIO">
                            <source src="{{ asset('videos/video.mp4') }}" type="video/mp4">
                            Votre navigateur ne supporte pas les vidéos HTML5.
                        </video>
                    </div>

                    <div class="row mt-5">
                        <div class="col-md-4 text-center mb-4 mb-md-0 reveal reveal-d1">
                            <div class="stat-item">
                                <i class="bi bi-lightbulb text-yellow fs-1 mb-3" aria-hidden="true"></i>
                                <h3 class="text-white">Créativité</h3>
                                <p class="text-white-50">Des idées originales qui sortent du lot pour vous démarquer de la concurrence.</p>
                            </div>
                        </div>
                        <div class="col-md-4 text-center mb-4 mb-md-0 reveal reveal-d2">
                            <div class="stat-item">
                                <i class="bi bi-gear text-yellow fs-1 mb-3" aria-hidden="true"></i>
                                <h3 class="text-white">Technologie</h3>
                                <p class="text-white-50">Les dernières innovations techniques pour des expériences immersives et performantes.</p>
                            </div>
                        </div>
                        <div class="col-md-4 text-center reveal reveal-d3">
                            <div class="stat-item">
                                <i class="bi bi-graph-up text-yellow fs-1 mb-3" aria-hidden="true"></i>
                                <h3 class="text-white">Résultats</h3>
                                <p class="text-white-50">Une approche data-driven pour garantir le succès de vos projets digitaux.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Élément décoratif animé -->
    <div class="position-absolute top-50 start-0 translate-middle-y d-none d-lg-block" style="width: 200px; height: 200px; background: var(--c-yellow); border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; animation: pulse 8s infinite alternate; margin-left: -100px; filter: blur(40px); opacity: 0.3;"></div>
    <div class="position-absolute bottom-0 end-0 d-none d-lg-block" style="width: 250px; height: 250px; background: var(--c-yellow); border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; animation: pulse 10s infinite alternate-reverse; margin-right: -125px; margin-bottom: -125px; filter: blur(40px); opacity: 0.3;"></div>
</section>

<!-- Aperçu des prestations -->
<section id="home-services" class="home-services py-5 position-relative overflow-hidden">
    <div class="container py-5">
        <div class="text-center mb-5">
            <p class="font-hand text-yellow fs-2 mb-3 reveal">Ce que nous faisons</p>
            <h2 class="display-4 text-white reveal">Nos <span class="text-yellow">expertises</span></h2>
        </div>

        <div class="row g-4">
            @foreach($prestations as $slug => $prestation)
                @php($isExternal = !empty($prestation['external_url']))
                <div class="col-lg-4 col-md-6">
                    <a href="{{ \App\Support\Agency::prestationUrl($slug, $prestation) }}"
                       class="home-service-card reveal reveal-d{{ ($loop->index % 3) + 1 }} hover-target"
                       @if($isExternal) target="_blank" rel="noopener" @endif>
                        <span class="home-service-icon" aria-hidden="true"><i class="bi {{ $prestation['icon'] }}"></i></span>
                        <h3 class="h4 text-white mb-2">{{ $prestation['title'] }}</h3>
                        <p class="text-white-50 mb-3">{{ \Illuminate\Support\Str::limit($prestation['short'], 110) }}</p>
                        <span class="home-service-more">
                            @if($isExternal)
                                Voir sur {{ $prestation['partner'] ?? 'le site partenaire' }} <i class="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i>
                            @else
                                En savoir plus <i class="bi bi-arrow-right-short" aria-hidden="true"></i>
                            @endif
                        </span>
                    </a>
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- Réalisations mises en avant (cochées dans l'admin) ou, à défaut, les 3 plus récentes -->
@if($featured->isNotEmpty())
<section id="home-projects" class="py-5">
    <div class="container py-5">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-5">
            <div>
                <p class="font-hand text-yellow fs-2 mb-2 reveal">Quelques projets</p>
                @if($featuredIsSelection)
                    <h2 class="display-5 text-white mb-0 reveal">Réalisations <span class="text-yellow">à la une</span></h2>
                @else
                    <h2 class="display-5 text-white mb-0 reveal">Nos dernières <span class="text-yellow">réalisations</span></h2>
                @endif
            </div>
            <a href="{{ route('portfolio') }}" class="btn-impakt hover-target reveal">Toutes nos réalisations</a>
        </div>

        <div class="row g-4">
            @foreach($featured as $project)
                <div class="col-md-4">
                    <a href="{{ route('portfolio.show', $project->slug) }}" class="featured-card d-block reveal reveal-d{{ $loop->iteration }}">
                        <img src="{{ $project->image }}" alt="{{ $project->has_image ? $project->title : '' }}" loading="lazy">
                        <div class="p-4">
                            <span class="badge bg-warning text-dark text-uppercase mb-2">{{ $project->category_label }}</span>
                            <h3 class="h5 text-white mb-1">{{ $project->title }}</h3>
                            @if($project->excerpt)
                                <p class="text-white-50 small mb-0">{{ $project->excerpt }}</p>
                            @endif
                        </div>
                    </a>
                </div>
            @endforeach
        </div>
    </div>
</section>
@endif

<!-- Chiffres clés (source unique : config/agency.php > stats) -->
@if(!empty($stats))
<section id="stats" class="stats-section py-5 position-relative overflow-hidden">
    <div class="container py-5 position-relative" style="z-index: 1;">
        <div class="text-center mb-5">
            <p class="font-hand text-yellow fs-2 mb-3 reveal">En quelques chiffres</p>
            <h2 class="display-4 text-white reveal">Des chiffres qui parlent</h2>
        </div>

        <div class="row g-4 justify-content-center">
            @foreach($stats as $key => $stat)
                <div class="col-6 col-md-3">
                    <div class="stat-box text-center position-relative reveal {{ $loop->index ? 'reveal-d'.$loop->index : '' }}">
                        <div class="stat-icon-wrapper mb-3">
                            <div class="stat-icon-bg">
                                <i class="bi {{ $stat['icon'] }} stat-icon" aria-hidden="true"></i>
                            </div>
                        </div>
                        <div class="stat-number-wrapper">
                            <span class="stat-number" data-target="{{ $stat['value'] }}">{{ $stat['value'] }}</span>
                            @if($stat['suffix'] !== '')
                                <span class="stat-plus">{{ $stat['suffix'] }}</span>
                            @endif
                        </div>
                        <p class="stat-label">{{ $stat['label'] }}</p>
                        <div class="stat-glow"></div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>

    <!-- Background animated elements -->
    <div class="position-absolute top-0 start-0 w-100 h-100" aria-hidden="true">
        <div class="stat-bg-shape stat-shape-1"></div>
        <div class="stat-bg-shape stat-shape-2"></div>
        <div class="stat-bg-shape stat-shape-3"></div>
    </div>
</section>
@endif

<!-- Bandeau logos clients (masqué s'il n'y en a aucun) -->
@if($clients->isNotEmpty())
<section id="home-clients" class="py-5">
    <div class="container py-4">
        <p class="font-hand text-yellow fs-2 text-center mb-4 reveal">Ils nous ont fait confiance</p>
        <div class="home-clients reveal">
            @foreach($clients as $client)
                <div class="client-logo">
                    @if($client->url)
                        <a href="{{ $client->url }}" target="_blank" rel="noopener" aria-label="{{ $client->name }}">
                            <img src="{{ $client->logo }}" alt="{{ $client->name }}" loading="lazy">
                        </a>
                    @else
                        <img src="{{ $client->logo }}" alt="{{ $client->name }}" loading="lazy">
                    @endif
                </div>
            @endforeach
        </div>
    </div>
</section>
@endif

<!-- Témoignages (masqué s'il n'y en a aucun de publié) -->
@include('partials.testimonials', ['testimonials' => $testimonials])

<!-- Appel à l'action final -->
<section id="home-cta" class="home-cta py-5 text-center">
    <div class="container py-5">
        <div class="reveal">
            <p class="font-hand text-yellow fs-2 mb-2">Un projet en tête ?</p>
            <h2 class="display-4 text-white mb-4">Créons ensemble votre <span class="text-yellow">impact</span></h2>
            <p class="text-white-50 fs-5 mb-5 mx-auto" style="max-width: 640px;">
                Racontez-nous votre projet : nous revenons vers vous avec un devis gratuit et détaillé.
            </p>
            <div class="d-flex flex-wrap justify-content-center align-items-center gap-3">
                <a href="{{ route('contact') }}" class="btn-impakt hover-target">Demander un devis gratuit</a>
                @if(config('agency.booking_url'))
                    <a href="{{ config('agency.booking_url') }}" class="btn-impakt hover-target" target="_blank" rel="noopener">
                        <i class="bi bi-calendar-check me-2" aria-hidden="true"></i>Prendre rendez-vous
                    </a>
                @endif
            </div>
        </div>
    </div>
</section>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', function() {
        // Habillage vidéo : muet et en boucle, aucun contrôle à piloter.
        const video = document.getElementById('showreel-video');

        if (video) {
            // Certains navigateurs refusent encore l'autoplay au premier rendu :
            // on relance dès que la section entre dans le champ de vision.
            const tryPlay = () => video.play().catch(() => {});

            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                // Respect du réglage système : on garde l'image d'affiche figée.
                video.removeAttribute('autoplay');
                video.pause();
            } else {
                tryPlay();
                new IntersectionObserver((entries) => {
                    entries.forEach((e) => (e.isIntersecting ? tryPlay() : video.pause()));
                }, { threshold: 0.25 }).observe(video);
            }
        }

        // Animation des compteurs (désactivée si l'utilisateur réduit les animations)
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const statNumbers = reduceMotion ? [] : document.querySelectorAll('.stat-number');
        const animationDuration = 2000; // 2 secondes
        const frameRate = 60; // 60 fps
        const totalFrames = animationDuration / (1000 / frameRate);

        const animateCounter = (element) => {
            const target = parseInt(element.getAttribute('data-target'));
            const increment = target / totalFrames;
            let current = 0;
            let frame = 0;

            const updateCounter = () => {
                frame++;
                current += increment;

                if (frame < totalFrames) {
                    element.textContent = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    element.textContent = target;
                }
            };

            updateCounter();
        };

        // Observer pour déclencher l'animation quand visible
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    animateCounter(entry.target);
                    entry.target.classList.add('animated');

                    // Ajouter un effet visuel quand l'animation se termine
                    setTimeout(() => {
                        entry.target.parentElement.classList.add('animation-complete');
                    }, animationDuration);
                }
            });
        }, observerOptions);

        // Observer chaque compteur
        statNumbers.forEach(counter => {
            observer.observe(counter);
        });

        // Effet de survol sur les boîtes de stats
        const statBoxes = document.querySelectorAll('.stat-box');
        statBoxes.forEach(box => {
            box.addEventListener('mouseenter', function() {
                this.querySelector('.stat-glow').style.opacity = '1';
            });

            box.addEventListener('mouseleave', function() {
                this.querySelector('.stat-glow').style.opacity = '0';
            });
        });
    });
</script>
@endpush

@push('styles')
<style>
/* Hero : hauteur ajustée (évite le grand vide sous le navbar fixe) */
#hero {
    min-height: calc(100vh - 260px);
    padding-top: 0;
}
@media (max-width: 991px) {
    #hero { min-height: auto; padding-top: 0.5rem; padding-bottom: 2rem; }
}

/* Styles pour la section stats améliorée */
.stats-section {
    background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
    position: relative;
}

.stat-box {
    padding: 2rem 1rem;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 207, 28, 0.1);
    border-radius: 20px;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
    position: relative;
    overflow: hidden;
}

.stat-box:hover {
    transform: translateY(-10px);
    background: rgba(255, 207, 28, 0.05);
    border-color: rgba(255, 207, 28, 0.3);
    box-shadow: 0 10px 30px rgba(255, 207, 28, 0.1);
}

.stat-icon-wrapper {
    position: relative;
    display: inline-block;
}

.stat-icon-bg {
    width: 60px;
    height: 60px;
    background: rgba(255, 207, 28, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
    transition: all 0.3s ease;
}

.stat-box:hover .stat-icon-bg {
    background: var(--c-yellow);
    transform: rotate(360deg);
}

.stat-icon {
    font-size: 1.5rem;
    color: var(--c-yellow);
    transition: all 0.3s ease;
}

.stat-box:hover .stat-icon {
    color: var(--c-black);
}

.stat-number-wrapper {
    position: relative;
    margin: 1rem 0;
}

.stat-number {
    font-family: var(--f-heading);
    font-size: 3rem;
    font-weight: 900;
    color: white;
    display: inline-block;
    position: relative;
}

.stat-plus, .stat-percent {
    font-family: var(--f-heading);
    font-size: 1.5rem;
    color: var(--c-yellow);
    margin-left: 5px;
    font-weight: 700;
}

.stat-label {
    font-family: var(--f-body);
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.7);
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.stat-glow {
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 207, 28, 0.1) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
}

.animation-complete .stat-number {
    animation: numberPulse 0.5s ease;
}

@keyframes numberPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
}

/* Formes animées en arrière-plan */
.stat-bg-shape {
    position: absolute;
    border-radius: 50%;
    filter: blur(40px);
    opacity: 0.1;
}

.stat-shape-1 {
    width: 300px;
    height: 300px;
    background: var(--c-yellow);
    top: 10%;
    left: 5%;
    animation: float 20s infinite ease-in-out;
}

.stat-shape-2 {
    width: 200px;
    height: 200px;
    background: var(--c-yellow);
    top: 60%;
    right: 10%;
    animation: float 15s infinite ease-in-out reverse;
}

.stat-shape-3 {
    width: 150px;
    height: 150px;
    background: var(--c-yellow);
    bottom: 10%;
    left: 30%;
    animation: float 25s infinite ease-in-out;
}

/* Aperçu des prestations */
.home-services { background: linear-gradient(180deg, #0a0a0a 0%, #111 100%); }
.home-service-card {
    display: block;
    height: 100%;
    padding: 2rem;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    text-decoration: none;
    transition: transform .3s ease, border-color .3s ease, background .3s ease;
}
.home-service-card:hover, .home-service-card:focus-visible {
    transform: translateY(-8px);
    border-color: rgba(255, 207, 28, 0.35);
    background: rgba(255, 207, 28, 0.05);
}
.home-service-icon {
    width: 60px; height: 60px;
    border-radius: 16px;
    background: rgba(255, 207, 28, 0.1);
    color: var(--c-yellow);
    display: inline-flex; align-items: center; justify-content: center;
    font-size: 1.6rem;
    margin-bottom: 1.2rem;
}
.home-service-more { color: var(--c-yellow); font-weight: 600; font-size: .9rem; }

/* Réalisations à la une */
.featured-card {
    background: rgba(255,255,255,.02);
    border: 1px solid rgba(255,255,255,.06);
    border-radius: 18px;
    overflow: hidden;
    text-decoration: none;
    height: 100%;
    transition: transform .3s ease, border-color .3s ease;
}
.featured-card:hover, .featured-card:focus-visible { transform: translateY(-6px); border-color: var(--c-yellow); }
.featured-card img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; }

/* Bandeau logos clients */
.home-clients { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 50px; }
.home-clients .client-logo { opacity: .6; transition: all .4s ease; }
.home-clients .client-logo img { max-height: 60px; width: auto; filter: grayscale(100%); transition: all .4s ease; }
.home-clients .client-logo:hover { opacity: 1; }
.home-clients .client-logo:hover img { filter: grayscale(0%); }

/* Appel à l'action final */
.home-cta { background: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%); border-top: 1px solid rgba(255,207,28,.15); }

/* Responsive */
@media (max-width: 768px) {
    .stat-number {
        font-size: 2.5rem;
    }

    .stat-box {
        padding: 1.5rem 0.5rem;
    }
}
</style>
@endpush
