@php($whatsappUrl = \App\Support\Agency::whatsappUrl())
<nav class="navbar navbar-expand-lg fixed-top w-100" id="mainNavbar">
    <div class="container">
        <a class="navbar-brand-custom hover-target d-flex align-items-center" href="{{ route('home') }}" aria-label="{{ config('agency.name') }} — Accueil">
            <img src="{{ asset('images/logo.png') }}" alt="{{ config('agency.name') }}" class="navbar-logo-img">
        </a>

        <button class="navbar-toggler shadow-none border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Ouvrir le menu">
            <i class="bi bi-list fs-1 text-yellow"></i>
        </button>
        <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul class="navbar-nav align-items-lg-center gap-lg-3">
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('home') ? 'active' : '' }} hover-target" href="{{ route('home') }}" @if(request()->routeIs('home')) aria-current="page" @endif>Accueil</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('services*') ? 'active' : '' }} hover-target" href="{{ route('services') }}" @if(request()->routeIs('services')) aria-current="page" @endif>Nos Prestations</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('portfolio*') ? 'active' : '' }} hover-target" href="{{ route('portfolio') }}" @if(request()->routeIs('portfolio')) aria-current="page" @endif>Réalisations</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('about') ? 'active' : '' }} hover-target" href="{{ route('about') }}" @if(request()->routeIs('about')) aria-current="page" @endif>L'Agence</a>
                </li>
                @if(!empty($hasArticles))
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('articles.*') ? 'active' : '' }} hover-target" href="{{ route('articles.index') }}" @if(request()->routeIs('articles.index')) aria-current="page" @endif>Actualités</a>
                </li>
                @endif
                <li class="nav-item ms-lg-3 mt-3 mt-lg-0">
                    {{-- Mobile : appel direct. Ordinateur : fenêtre avec WhatsApp / appel. --}}
                    <a href="tel:{{ config('agency.phone_e164') }}" class="phone-bullet hover-target d-lg-none">
                        <i class="bi bi-telephone-fill me-1" aria-hidden="true"></i> {{ config('agency.phone') }}
                    </a>
                    <button type="button" class="phone-bullet hover-target d-none d-lg-inline-block border-0"
                            id="contactModalTrigger" aria-haspopup="dialog" aria-controls="contactModal">
                        {{ config('agency.phone') }}
                    </button>
                </li>
                <li class="nav-item ms-lg-3 mt-3 mt-lg-0">
                    <a class="btn-impakt hover-target"
                       style="padding: 0.5rem 1.5rem; font-size: 0.9rem; text-decoration: none;"
                       href="{{ route('contact') }}">
                       Devis Gratuit
                    </a>
                </li>
            </ul>
        </div>
    </div>
</nav>

<!-- Fenêtre Contact (fermeture : bouton, clic à l'extérieur ou touche Échap) -->
<div id="contactModal" class="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contactModalTitle" hidden>
    <div class="contact-modal-content">
        <h2 class="h4 text-white mb-4" id="contactModalTitle">Nous contacter</h2>

        @if($whatsappUrl)
            <a href="{{ $whatsappUrl }}" class="contact-option whatsapp" target="_blank" rel="noopener">
                <i class="bi bi-whatsapp me-2" aria-hidden="true"></i>
                WhatsApp
            </a>
        @endif

        <a href="tel:{{ config('agency.phone_e164') }}" class="contact-option phone">
            <i class="bi bi-telephone-fill me-2" aria-hidden="true"></i>
            Appel téléphonique
        </a>

        @if(config('agency.booking_url'))
            <a href="{{ config('agency.booking_url') }}" class="contact-option phone" target="_blank" rel="noopener">
                <i class="bi bi-calendar-check me-2" aria-hidden="true"></i>
                Prendre rendez-vous
            </a>
        @endif

        <button type="button" class="close-modal" id="contactModalClose" aria-label="Fermer">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
        </button>
    </div>
</div>

<script>
(function () {
    var modal = document.getElementById('contactModal');
    var trigger = document.getElementById('contactModalTrigger');
    var closeBtn = document.getElementById('contactModalClose');
    if (!modal) return;
    var lastFocus = null;

    function openContactModal() {
        lastFocus = document.activeElement;
        modal.hidden = false;
        // Laisse le navigateur appliquer « hidden=false » avant l'animation
        requestAnimationFrame(function () { modal.classList.add('active'); });
        var first = modal.querySelector('a, button');
        if (first) first.focus();
        document.addEventListener('keydown', onKeydown);
    }

    function closeContactModal() {
        modal.classList.remove('active');
        document.removeEventListener('keydown', onKeydown);
        setTimeout(function () { modal.hidden = true; }, 300);
        // Rend le focus à l'élément qui a ouvert la fenêtre
        if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    function onKeydown(e) {
        if (e.key === 'Escape') {
            closeContactModal();
            return;
        }
        // Garde le focus clavier à l'intérieur de la fenêtre
        if (e.key === 'Tab') {
            var items = modal.querySelectorAll('a, button');
            if (!items.length) return;
            var first = items[0], last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    }

    if (trigger) trigger.addEventListener('click', openContactModal);
    if (closeBtn) closeBtn.addEventListener('click', closeContactModal);
    // Clic sur le fond sombre = fermeture
    modal.addEventListener('click', function (e) { if (e.target === modal) closeContactModal(); });

    // Compatibilité avec d'éventuels appels existants
    window.openContactModal = openContactModal;
    window.closeContactModal = closeContactModal;
})();
</script>
