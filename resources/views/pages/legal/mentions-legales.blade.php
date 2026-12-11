@extends('layouts.app')

@section('title', 'Mentions légales — ' . config('agency.name'))
@section('meta_description', 'Mentions légales du site IMPAKT STUDIO.')

@section('content')
@include('pages.legal._header', ['title' => 'Mentions légales'])

<section class="legal-page py-5">
    <div class="container" style="max-width: 860px;">

        <h2 class="text-yellow h4 mt-4">1. Éditeur du site</h2>
        <p>
            Le site <strong>{{ config('agency.name') }}</strong> est édité par :<br>
            <strong>{{ config('agency.legal_name') }}</strong> (nom commercial : {{ config('agency.name') }})<br>
            Forme juridique : {{ config('agency.legal.form') }}<br>
            Adresse : {{ config('agency.address.street') }}, {{ config('agency.address.postal_code') }} {{ config('agency.address.city') }}, {{ config('agency.address.region') }}<br>
            SIREN : {{ config('agency.legal.siren') }} — SIRET : {{ config('agency.legal.siret') }}<br>
            Code APE/NAF : {{ config('agency.legal.ape') }} (Production de films et de programmes pour la télévision)<br>
            {{ config('agency.legal.vat_note') }}<br>
            Email : <a href="mailto:{{ config('agency.email') }}" class="text-yellow">{{ config('agency.email') }}</a><br>
            Téléphone : {{ config('agency.phone') }}
        </p>

        <h2 class="text-yellow h4 mt-4">2. Directeur de la publication</h2>
        <p>{{ config('agency.legal.director') }}</p>

        <h2 class="text-yellow h4 mt-4">3. Hébergeur</h2>
        <p>
            Le site est hébergé par <strong>{{ config('agency.legal.host') }}</strong><br>
            {{ config('agency.legal.host_address') }}<br>
            Téléphone : {{ config('agency.legal.host_phone') }}<br>
            @if(config('agency.legal.host_url'))
                Site : <a href="{{ config('agency.legal.host_url') }}" target="_blank" rel="noopener" class="text-yellow">{{ config('agency.legal.host_url') }}</a>
            @endif
        </p>

        <h2 class="text-yellow h4 mt-4">4. Propriété intellectuelle</h2>
        <p>
            L'ensemble des contenus présents sur ce site (textes, images, vidéos, logos, graphismes, éléments de charte)
            sont, sauf mention contraire, la propriété exclusive de {{ config('agency.name') }} ou de ses partenaires.
            Toute reproduction, représentation, modification ou exploitation, totale ou partielle, sans autorisation
            écrite préalable est interdite et constituerait une contrefaçon sanctionnée par le Code de la propriété intellectuelle.
        </p>

        <h2 class="text-yellow h4 mt-4">5. Données personnelles</h2>
        <p>
            Les informations recueillies via les formulaires du site font l'objet d'un traitement destiné à répondre
            à vos demandes. Pour en savoir plus sur la gestion de vos données et l'exercice de vos droits, consultez notre
            <a href="{{ route('confidentialite') }}" class="text-yellow">politique de confidentialité</a>.
        </p>

        <h2 class="text-yellow h4 mt-4">6. Cookies</h2>
        <p>
            Ce site utilise uniquement des cookies strictement nécessaires à son fonctionnement (session, sécurité).
            Aucun cookie de traçage publicitaire n'est déposé sans votre consentement.
        </p>

        <h2 class="text-yellow h4 mt-4">7. Responsabilité</h2>
        <p>
            {{ config('agency.name') }} s'efforce d'assurer l'exactitude des informations diffusées sur ce site mais ne saurait
            être tenue responsable des erreurs, omissions ou d'une indisponibilité temporaire du service.
        </p>

        <p class="text-white-50 mt-5"><small>Dernière mise à jour : {{ \App\Support\Agency::legalUpdatedAt() }}.</small></p>
    </div>
</section>
@endsection
