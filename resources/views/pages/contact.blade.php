@extends('layouts.app')

@section('title', 'Contact — ' . config('agency.name'))
@section('meta_description', 'Contactez IMPAKT STUDIO en Martinique pour votre projet de branding, vidéo, web ou stratégie digitale. Devis gratuit sous 24-48h.')

@section('content')
<!-- ============================================== -->
<!-- PAGE CONTACT (Thème Jaune Dominant)             -->
<!-- ============================================== -->
<section id="view-contact" class="contact-theme-yellow py-5">
    <div class="container py-5 mt-4">
        <!-- Messages de succès/erreur -->
        @if(session('success'))
            <div class="alert alert-success alert-dismissible fade show text-center" role="alert">
                {{ session('success') }}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fermer"></button>
            </div>
        @endif

        @if($errors->any())
            <div class="alert alert-danger alert-dismissible fade show text-center" role="alert">
                <ul class="mb-0 list-unstyled">
                    @foreach($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fermer"></button>
            </div>
        @endif

        <div class="row justify-content-center reveal">
            <div class="col-lg-8 text-center mb-5">
                <p class="font-hand fs-1 text-black mb-0">C'est le moment de passer à l'action</p>
                <h1 class="display-2 text-uppercase text-black">Briefez-<span class="text-stroke-white">nous</span></h1>
            </div>
        </div>

        <div class="row justify-content-center">
            <div class="col-lg-8">
                <div class="bg-black p-5 rounded-4 shadow-lg reveal">
                    <form action="{{ route('contact.submit') }}" method="POST">
                        @csrf
                        {{-- Honeypot anti-bot : doit rester vide --}}
                        <input type="text" name="website" tabindex="-1" autocomplete="off" class="d-none" aria-hidden="true">
                        <div class="row g-4">
                            <div class="col-md-6">
                                <div class="form-floating">
                                    <input type="text" class="form-control form-control-impakt @error('name') is-invalid @enderror"
                                           id="name" name="name" placeholder="Votre nom" value="{{ old('name') }}" required>
                                    <label for="name">Votre nom</label>
                                    @error('name')<div class="invalid-feedback">{{ $message }}</div>@enderror
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-floating">
                                    <input type="email" class="form-control form-control-impakt @error('email') is-invalid @enderror"
                                           id="email" name="email" placeholder="Votre email" value="{{ old('email') }}" required>
                                    <label for="email">Votre email</label>
                                    @error('email')<div class="invalid-feedback">{{ $message }}</div>@enderror
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-floating">
                                    <input type="tel" class="form-control form-control-impakt @error('phone') is-invalid @enderror"
                                           id="phone" name="phone" placeholder="Votre téléphone" value="{{ old('phone') }}">
                                    <label for="phone">Votre téléphone</label>
                                    @error('phone')<div class="invalid-feedback">{{ $message }}</div>@enderror
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-floating">
                                    <input type="text" class="form-control form-control-impakt @error('company') is-invalid @enderror"
                                           id="company" name="company" placeholder="Votre entreprise" value="{{ old('company') }}">
                                    <label for="company">Votre entreprise</label>
                                    @error('company')<div class="invalid-feedback">{{ $message }}</div>@enderror
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-floating">
                                    <select class="form-control form-control-impakt @error('project_type') is-invalid @enderror"
                                            id="project_type" name="project_type" required>
                                        <option value="" selected disabled>Sélectionnez un service</option>
                                        @foreach(\App\Models\Contact::PROJECT_TYPES as $value => $label)
                                            <option value="{{ $value }}" {{ old('project_type') == $value ? 'selected' : '' }}>{{ $label }}</option>
                                        @endforeach
                                    </select>
                                    <label for="project_type">Service intéressé</label>
                                    @error('project_type')<div class="invalid-feedback">{{ $message }}</div>@enderror
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-floating">
                                    <textarea class="form-control form-control-impakt @error('message') is-invalid @enderror"
                                              id="message" name="message" rows="5" placeholder="Décrivez votre projet" required>{{ old('message') }}</textarea>
                                    <label for="message">Décrivez votre projet</label>
                                    @error('message')<div class="invalid-feedback">{{ $message }}</div>@enderror
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" value="1" id="newsletter" name="newsletter" {{ old('newsletter') ? 'checked' : '' }}>
                                    <label class="form-check-label text-white-50" for="newsletter">
                                        Je souhaite recevoir la newsletter d'IMPAKT Studio
                                    </label>
                                </div>
                                <div class="form-check mt-2">
                                    <input class="form-check-input @error('consent') is-invalid @enderror" type="checkbox" value="1" id="consent" name="consent" {{ old('consent') ? 'checked' : '' }} required>
                                    <label class="form-check-label text-white-50" for="consent">
                                        J'accepte que mes données soient traitées pour répondre à ma demande, conformément à la
                                        <a href="{{ route('confidentialite') }}" class="text-yellow" target="_blank" rel="noopener">politique de confidentialité</a>. *
                                    </label>
                                    @error('consent')<div class="invalid-feedback d-block">{{ $message }}</div>@enderror
                                </div>
                            </div>
                            <div class="col-12 text-center mt-4">
                                <button type="submit" class="btn-impakt-yellow w-100 hover-target">
                                    Envoyer le missile <i class="bi bi-rocket-takeoff ms-2"></i>
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <!-- Contact Info -->
        <div class="row justify-content-center mt-5 pt-5">
            <div class="col-lg-8">
                <div class="row g-4">
                    <div class="col-md-4 text-center reveal">
                        <div class="bg-black p-4 rounded-4 h-100">
                            <i class="bi bi-geo-alt fs-1 text-yellow mb-3"></i>
                            <h2 class="h4 text-white">Adresse</h2>
                            <p class="mb-0">{{ config('agency.address.postal_code') }} {{ config('agency.address.city') }}<br>{{ config('agency.address.region') }}</p>
                        </div>
                    </div>
                    <div class="col-md-4 text-center reveal" data-aos-delay="100">
                        <div class="bg-black p-4 rounded-4 h-100">
                            <i class="bi bi-telephone fs-1 text-yellow mb-3"></i>
                            <h2 class="h4 text-white">Téléphone</h2>
                            <p class="mb-0"><a href="tel:{{ config('agency.phone_e164') }}" class="text-white text-decoration-none">{{ config('agency.phone') }}</a></p>
                        </div>
                    </div>
                    <div class="col-md-4 text-center reveal" data-aos-delay="200">
                        <div class="bg-black p-4 rounded-4 h-100">
                            <i class="bi bi-envelope fs-1 text-yellow mb-3"></i>
                            <h2 class="h4 text-white">Email</h2>
                            <p class="mb-0"><a href="mailto:{{ config('agency.email') }}" class="text-white text-decoration-none">{{ config('agency.email') }}</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Carte Google Maps -->
        <div class="row justify-content-center mt-5">
            <div class="col-lg-10">
                <div class="map-wrapper rounded-4 overflow-hidden shadow-lg reveal">
                    <iframe
                        title="Localisation {{ config('agency.name') }}"
                        src="https://www.google.com/maps?q={{ urlencode(config('services.google.maps_embed_query')) }}&output=embed"
                        width="100%" height="380" style="border:0;"
                        allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
                @if(config('services.google.business_url'))
                    <div class="text-center mt-3">
                        <a href="{{ config('services.google.business_url') }}" target="_blank" rel="noopener" class="text-black fw-bold text-decoration-underline">
                            <i class="bi bi-google me-1"></i> Voir notre fiche Google & laisser un avis
                        </a>
                    </div>
                @endif
            </div>
        </div>
    </div>
</section>
@endsection

@push('styles')
<style>
/* Thème de la page contact */
.contact-theme-yellow {
    background-color: var(--c-yellow);
    min-height: 100vh;
}

.text-stroke-white {
    color: transparent;
    -webkit-text-stroke: 2px white;
}

/* Champs du formulaire */
.form-control-impakt {
    background-color: transparent !important;
    color: white !important;
    border: 1px solid #6c757d !important;
    border-radius: 0 !important;
    height: 80px !important;
    padding: 2rem 1rem 1rem 1rem !important;
    line-height: 1.5;
}
.form-control-impakt:focus {
    color: white;
    background-color: transparent;
    border-color: var(--c-yellow);
    box-shadow: 0 0 0 0.25rem rgba(255, 207, 28, 0.25);
}
.form-control-impakt::placeholder { color: #6c757d; }
.form-floating > .form-control-impakt ~ label { color: #6c757d; }
.form-floating > .form-control-impakt:focus ~ label,
.form-floating > .form-control-impakt:not(:placeholder-shown) ~ label { color: var(--c-yellow); }

/* Bouton page contact */
.btn-impakt-yellow {
    background-color: var(--c-yellow);
    color: var(--c-black);
    border: 2px solid var(--c-yellow);
    padding: 12px 30px;
    font-size: 1.25rem;
    font-weight: 700;
    border-radius: 50px;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}
.btn-impakt-yellow:hover {
    background-color: transparent;
    color: var(--c-yellow);
    border-color: var(--c-black);
    transform: translateY(-3px);
}

.map-wrapper { line-height: 0; }

@media (max-width: 768px) {
    .display-2 { font-size: 3rem; }
    .text-stroke-white { -webkit-text-stroke: 1.5px white; }
}
</style>
@endpush
