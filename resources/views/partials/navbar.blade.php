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
                    <a class="nav-link {{ request()->routeIs('services') ? 'active' : '' }} hover-target" href="{{ route('services') }}" @if(request()->routeIs('services')) aria-current="page" @endif>Nos Prestations</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('portfolio*') ? 'active' : '' }} hover-target" href="{{ route('portfolio') }}" @if(request()->routeIs('portfolio*')) aria-current="page" @endif>Réalisations</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('about') ? 'active' : '' }} hover-target" href="{{ route('about') }}" @if(request()->routeIs('about')) aria-current="page" @endif>L'Agence</a>
                </li>
               <li class="nav-item ms-lg-3 mt-3 mt-lg-0">

    <!-- Bouton bullet blanc -->
    <a href="#"
       class="phone-bullet hover-target"
       onclick="openContactModal(); return false;">
       {{ config('agency.phone') }}
    </a>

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

<!-- Modal Contact -->
<div id="contactModal" class="contact-modal" role="dialog" aria-modal="true" aria-label="Nous contacter">
    <div class="contact-modal-content">
        <h4 class="text-white mb-4">Nous contacter</h4>

        <a href="https://wa.me/{{ config('agency.whatsapp') }}" class="contact-option whatsapp" target="_blank" rel="noopener">
            <i class="bi bi-whatsapp me-2"></i>
            WhatsApp
        </a>

        <a href="tel:{{ config('agency.phone_e164') }}" class="contact-option phone">
            <i class="bi bi-telephone-fill me-2"></i>
            Appel téléphonique
        </a>

        <button class="close-modal" onclick="closeContactModal()" aria-label="Fermer">
            <i class="bi bi-x-lg"></i>
        </button>
    </div>
</div>
