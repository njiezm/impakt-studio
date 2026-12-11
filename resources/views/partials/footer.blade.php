<footer class="footer py-5 bg-black text-white">
    <div class="container">
        <div class="row">
            <div class="col-lg-3 col-md-6 mb-4">
                <span class="d-inline-block mb-3" style="background:#fff;padding:10px 16px;border-radius:14px;line-height:0;">
                    <img src="{{ asset('images/logo.png') }}" alt="{{ config('agency.name') }}" style="height:52px;width:auto;">
                </span>
                <h2 class="font-hand fs-2 text-yellow mb-3">Restons connectés</h2>
                <p class="mb-3">Prêts à créer l'IMPACT ?</p>
                <div class="d-flex gap-3">
                    <a href="{{ config('agency.social.instagram') }}" class="social-icon hover-target" target="_blank" rel="noopener" aria-label="Instagram">
                        <i class="bi bi-instagram text-white fs-5"></i>
                    </a>
                    <a href="{{ config('agency.social.linkedin') }}" class="social-icon hover-target" target="_blank" rel="noopener" aria-label="LinkedIn">
                        <i class="bi bi-linkedin text-white fs-5"></i>
                    </a>
                    @if(config('agency.social.youtube'))
                    <a href="{{ config('agency.social.youtube') }}" class="social-icon hover-target" target="_blank" rel="noopener" aria-label="YouTube">
                        <i class="bi bi-youtube text-white fs-5"></i>
                    </a>
                    @endif
                </div>
            </div>
            <div class="col-lg-3 col-md-6 mb-4">
                <h2 class="font-hand fs-2 text-yellow mb-3">Navigation</h2>
                <ul class="list-unstyled">
                    <li class="mb-2"><a href="{{ route('home') }}" class="text-white-50 text-decoration-none hover-target">Accueil</a></li>
                    <li class="mb-2"><a href="{{ route('services') }}" class="text-white-50 text-decoration-none hover-target">Prestations</a></li>
                    <li class="mb-2"><a href="{{ route('portfolio') }}" class="text-white-50 text-decoration-none hover-target">Réalisations</a></li>
                    <li class="mb-2"><a href="{{ route('about') }}" class="text-white-50 text-decoration-none hover-target">L'Agence</a></li>
                    @if(!empty($hasArticles))
                        <li class="mb-2"><a href="{{ route('articles.index') }}" class="text-white-50 text-decoration-none hover-target">Actualités</a></li>
                    @endif
                    <li class="mb-2"><a href="{{ route('contact') }}" class="text-white-50 text-decoration-none hover-target">Contact</a></li>
                </ul>
            </div>
            <div class="col-lg-3 col-md-6 mb-4">
                <h2 class="font-hand fs-2 text-yellow mb-3">Contact</h2>
                <p class="mb-2"><i class="bi bi-geo-alt text-yellow me-2"></i> {{ config('agency.address.postal_code') }} {{ config('agency.address.city') }}, {{ config('agency.address.region') }}</p>
                <p class="mb-2"><a href="tel:{{ config('agency.phone_e164') }}" class="text-white-50 text-decoration-none hover-target"><i class="bi bi-telephone text-yellow me-2"></i> {{ config('agency.phone') }}</a></p>
                <p class="mb-2"><a href="mailto:{{ config('agency.email') }}" class="text-white-50 text-decoration-none hover-target"><i class="bi bi-envelope text-yellow me-2"></i> {{ config('agency.email') }}</a></p>
                @if(config('agency.booking_url'))
                    <p class="mb-2"><a href="{{ config('agency.booking_url') }}" target="_blank" rel="noopener" class="text-white-50 text-decoration-none hover-target"><i class="bi bi-calendar-check text-yellow me-2"></i> Prendre rendez-vous</a></p>
                @endif
            </div>
            <div class="col-lg-3 col-md-6 mb-4" id="newsletter">
                <h2 class="font-hand fs-2 text-yellow mb-3">Newsletter</h2>
                <p class="mb-3 text-white-50">Recevez nos actus & conseils.</p>
                @if(session('newsletter_success'))
                    <div class="alert alert-success py-2 px-3 small" role="status">{{ session('newsletter_success') }}</div>
                @endif
                <form action="{{ route('newsletter.subscribe') }}#newsletter" method="POST" class="d-flex flex-column gap-2">
                    @csrf
                    {{-- Honeypot anti-bot --}}
                    <input type="text" name="website" tabindex="-1" autocomplete="off" class="d-none" aria-hidden="true">
                    {{-- Erreurs du sac « newsletter » uniquement (pas celles du formulaire de devis) --}}
                    <div class="input-group">
                        <input type="email" name="email" class="form-control @error('email', 'newsletter') is-invalid @enderror" placeholder="Votre email" aria-label="Votre email" autocomplete="email" required>
                        <button class="btn btn-warning fw-bold" type="submit" aria-label="S'inscrire"><i class="bi bi-send"></i></button>
                    </div>
                    @error('email', 'newsletter')<small class="text-warning">{{ $message }}</small>@enderror
                    <small class="text-white-50">Un e-mail de confirmation vous sera envoyé. Désinscription en un clic.</small>
                </form>
            </div>
        </div>
        <hr class="my-4 border-secondary">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
            <p class="mb-0 text-white-50 small">&copy; {{ date('Y') }} {{ config('agency.name') }} — Tous droits réservés</p>
            <ul class="list-inline mb-0 small">
                <li class="list-inline-item"><a href="{{ route('mentions-legales') }}" class="text-white-50 text-decoration-none hover-target">Mentions légales</a></li>
                <li class="list-inline-item text-secondary">·</li>
                <li class="list-inline-item"><a href="{{ route('confidentialite') }}" class="text-white-50 text-decoration-none hover-target">Confidentialité</a></li>
                <li class="list-inline-item text-secondary">·</li>
                <li class="list-inline-item"><a href="{{ route('cgv') }}" class="text-white-50 text-decoration-none hover-target">CGV</a></li>
            </ul>
        </div>
    </div>
</footer>
