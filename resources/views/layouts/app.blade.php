<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    {{--
        Écran de chargement : affiché uniquement à la première page vue de la session.
        Ce script tourne avant le rendu pour éviter tout flash du loader.
    --}}
    <script>
        (function () {
            try {
                var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (reduce || sessionStorage.getItem('impakt_loader_seen')) {
                    document.documentElement.classList.add('no-loader');
                }
                sessionStorage.setItem('impakt_loader_seen', '1');
            } catch (e) {
                document.documentElement.classList.add('no-loader');
            }
        })();
    </script>
    <noscript><style>.loading-screen { display: none !important; }</style></noscript>

    @php($pageTitle = trim(html_entity_decode(strip_tags($__env->yieldContent('title', config('agency.name').' — '.config('agency.tagline'))), ENT_QUOTES)))
    @php($metaDescription = trim(html_entity_decode(strip_tags($__env->yieldContent('meta_description', 'Agence de communication digitale en Martinique : branding, production vidéo, web design et stratégie digitale. Créons ensemble un impact qui convertit.')), ENT_QUOTES)))
    @php($ogImage = trim($__env->yieldContent('og_image', asset('images/og-image.jpg'))))
    @php($ogType = trim($__env->yieldContent('og_type', 'website')))
    <title>{{ $pageTitle }}</title>

    <!-- SEO -->
    <meta name="description" content="{{ $metaDescription }}">
    <meta name="robots" content="@yield('robots', 'index, follow')">
    <meta name="author" content="{{ config('agency.name') }}">
    <link rel="canonical" href="{{ url()->current() }}">
    <meta name="theme-color" content="#0a0a0a">
    @if(config('services.google.site_verification'))
        <meta name="google-site-verification" content="{{ config('services.google.site_verification') }}">
    @endif

    <!-- Open Graph (type et image surchargeables par page : @@section('og_type'), @@section('og_image')) -->
    <meta property="og:type" content="{{ $ogType }}">
    <meta property="og:site_name" content="{{ config('agency.name') }}">
    <meta property="og:title" content="{{ $pageTitle }}">
    <meta property="og:description" content="{{ $metaDescription }}">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:image" content="{{ $ogImage }}">
    <meta property="og:locale" content="fr_FR">

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $pageTitle }}">
    <meta name="twitter:description" content="{{ $metaDescription }}">
    <meta name="twitter:image" content="{{ $ogImage }}">

    <!-- Favicon -->
    <link rel="icon" type="image/png" href="{{ asset('images/logo.png') }}">
    <link rel="apple-touch-icon" href="{{ asset('images/logo.png') }}">

    <!-- Données structurées : entreprise locale (SEO local Martinique) -->
    <script type="application/ld+json">
    {!! json_encode([
        '@context' => 'https://schema.org',
        '@type' => 'ProfessionalService',
        'name' => config('agency.name'),
        'description' => $metaDescription,
        'url' => url('/'),
        'email' => config('agency.email'),
        'telephone' => config('agency.phone_e164'),
        'image' => asset('images/og-image.jpg'),
        'address' => [
            '@type' => 'PostalAddress',
            'streetAddress' => config('agency.address.street'),
            'postalCode' => config('agency.address.postal_code'),
            'addressLocality' => config('agency.address.city'),
            'addressRegion' => config('agency.address.region'),
            'addressCountry' => config('agency.address.country'),
        ],
        'geo' => [
            '@type' => 'GeoCoordinates',
            'latitude' => config('agency.geo.lat'),
            'longitude' => config('agency.geo.lng'),
        ],
        'sameAs' => array_values(array_filter([
            config('agency.social.instagram'),
            config('agency.social.linkedin'),
            config('agency.social.youtube'),
        ])),
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}
    </script>
    {{-- Données structurées propres à la page (fiche projet, prestation, article…) --}}
    @stack('jsonld')

    <!-- Bootstrap, icônes, polices et styles du site — hébergés en local via Vite (RGPD, perf) -->
    @vite(['resources/css/site.css', 'resources/js/site.js'])
    @stack('styles')

    {{-- Mesure d'audience sans cookies : chargée uniquement si configurée dans le .env --}}
    @include('partials.analytics')
</head>
<body class="theme-dark">
    <!-- Lien d'évitement (accessibilité clavier) -->
    <a href="#main-content" class="skip-link">Aller au contenu</a>

    <!-- Loading Screen -->
    <div class="loading-screen" id="loadingScreen" aria-hidden="true">
        <div class="loading-content">
            <img src="{{ asset('images/logo.png') }}" alt="" class="loading-logo-img">
            <div class="loading-bar">
                <div class="loading-progress"></div>
            </div>
        </div>
    </div>

    <!-- Curseur Personnalisé -->
    <div class="cursor-dot" aria-hidden="true"></div>
    <div class="cursor-outline" aria-hidden="true"></div>

    <!-- Navigation -->
    @include('partials.navbar')

    <!-- Main Content -->
    <main class="main-content" id="main-content">
        @yield('content')
    </main>

    <!-- Footer -->
    @include('partials.footer')

    {{-- Bouton WhatsApp flottant (masqué si aucun numéro n'est configuré) --}}
    @php($whatsappUrl = \App\Support\Agency::whatsappUrl())
    @if($whatsappUrl)
        <a href="{{ $whatsappUrl }}" class="whatsapp-float hover-target" target="_blank" rel="noopener" aria-label="Nous écrire sur WhatsApp">
            <i class="bi bi-whatsapp" aria-hidden="true"></i>
        </a>
    @endif

    <!-- Bandeau cookies (RGPD) -->
    @include('partials.cookie-consent')

    <!-- Scripts (Bootstrap est chargé via Vite / site.js) -->
    <script>
        // Écran de chargement : masqué dès que la page est prête, et au plus tard après 1,2 s.
        const hideLoader = () => {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.add('hide');
        };
        window.addEventListener('load', hideLoader);
        setTimeout(hideLoader, 1200);

        // Custom Cursor
        document.addEventListener('DOMContentLoaded', function() {
            const cursorDot = document.querySelector('.cursor-dot');
            const cursorOutline = document.querySelector('.cursor-outline');

            // Curseur personnalisé : uniquement avec une souris (pointeur fin, pas d'écran tactile)
            // et si l'utilisateur n'a pas demandé à réduire les animations.
            const hasFinePointer = window.matchMedia("(pointer: fine)").matches
                && !window.matchMedia("(pointer: coarse)").matches
                && !('ontouchstart' in window)
                && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (hasFinePointer && cursorDot && cursorOutline) {
                // La classe sur <html> active le masquage du curseur système (voir layout.css)
                document.documentElement.classList.add('custom-cursor-active');

                window.addEventListener('mousemove', (e) => {
                    const posX = e.clientX;
                    const posY = e.clientY;

                    cursorDot.style.left = `${posX}px`;
                    cursorDot.style.top = `${posY}px`;

                    cursorOutline.animate({
                        left: `${posX}px`,
                        top: `${posY}px`
                    }, { duration: 150, fill: "forwards" });
                });

                document.addEventListener('mouseover', (e) => {
                    if (e.target.closest('.hover-target') || e.target.tagName.toLowerCase() === 'a' || e.target.tagName.toLowerCase() === 'button') {
                        document.body.classList.add('cursor-hover');
                    } else {
                        document.body.classList.remove('cursor-hover');
                    }
                });
            }

            // Animations d'apparition : un seul observateur pour tout le site
            const revealElements = document.querySelectorAll('.reveal');
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

            revealElements.forEach(el => revealObserver.observe(el));
        });
    </script>

    @section('scripts')
    @show
    @stack('scripts')
</body>
</html>
