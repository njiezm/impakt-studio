@extends('layouts.app')

@section('title', 'Politique de confidentialité — ' . config('agency.name'))
@section('meta_description', 'Politique de confidentialité et protection des données personnelles (RGPD) — IMPAKT STUDIO.')

@section('content')
@include('pages.legal._header', ['title' => 'Politique de confidentialité'])

<section class="legal-page py-5">
    <div class="container" style="max-width: 860px;">
        <p class="text-white-50">
            La présente politique décrit comment {{ config('agency.name') }} ({{ config('agency.legal_name') }}) collecte,
            utilise et protège vos données personnelles conformément au Règlement Général sur la Protection des Données (RGPD)
            et à la loi Informatique et Libertés.
        </p>

        <h2 class="text-yellow h4 mt-4">1. Responsable du traitement</h2>
        <p>
            {{ config('agency.legal_name') }} — {{ config('agency.address.postal_code') }} {{ config('agency.address.city') }},
            {{ config('agency.address.region') }}.<br>
            Contact : <a href="mailto:{{ config('agency.email') }}" class="text-yellow">{{ config('agency.email') }}</a>
        </p>

        <h2 class="text-yellow h4 mt-4">2. Données collectées</h2>
        <p>Nous collectons uniquement les données que vous nous transmettez volontairement :</p>
        <ul>
            <li><strong>Formulaire de contact :</strong> nom, email, téléphone (facultatif), entreprise (facultatif), type de projet, budget et délai envisagés (facultatifs) et message.</li>
            <li><strong>Newsletter :</strong> adresse email, date d'inscription et date de confirmation. L'inscription n'est active qu'après un clic sur le lien de confirmation envoyé par e-mail (double confirmation).</li>
            <li><strong>Données techniques :</strong> adresse IP (à des fins de sécurité et de lutte contre le spam).</li>
        </ul>

        <h2 class="text-yellow h4 mt-4">3. Finalités et bases légales</h2>
        <ul>
            <li>Répondre à vos demandes de contact et établir un devis — base légale : mesures précontractuelles / consentement.</li>
            <li>Vous envoyer notre newsletter (si vous y avez consenti) — base légale : consentement.</li>
            <li>Assurer la sécurité du site — base légale : intérêt légitime.</li>
        </ul>

        <h2 class="text-yellow h4 mt-4">4. Durée de conservation</h2>
        <p>
            Les demandes de contact sont conservées pour la durée nécessaire à leur traitement, puis archivées au maximum 3 ans
            à compter du dernier contact. Les inscriptions à la newsletter sont conservées jusqu'à votre désinscription.
        </p>

        <h2 class="text-yellow h4 mt-4">5. Destinataires</h2>
        <p>
            Vos données sont destinées uniquement à {{ config('agency.name') }}. Elles ne sont ni vendues, ni cédées à des tiers.
            Elles peuvent être hébergées par notre prestataire technique ({{ config('agency.legal.host') }}) situé dans l'Union européenne.
        </p>

        <h2 class="text-yellow h4 mt-4">6. Vos droits</h2>
        <p>Conformément au RGPD, vous disposez des droits suivants :</p>
        <ul>
            <li>Droit d'accès, de rectification et d'effacement de vos données ;</li>
            <li>Droit à la limitation et à l'opposition au traitement ;</li>
            <li>Droit à la portabilité de vos données ;</li>
            <li>Droit de retirer votre consentement à tout moment.</li>
        </ul>
        <p>
            Pour exercer ces droits, contactez-nous à
            <a href="mailto:{{ config('agency.email') }}" class="text-yellow">{{ config('agency.email') }}</a>.
            Vous pouvez également introduire une réclamation auprès de la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener" class="text-yellow">www.cnil.fr</a>).
        </p>

        <h2 class="text-yellow h4 mt-4">7. Cookies</h2>
        <p>
            Ce site utilise uniquement des cookies techniques strictement nécessaires à son fonctionnement (gestion de session,
            protection contre la fraude). Aucun cookie de mesure d'audience ou publicitaire n'est déposé.
        </p>

        <h2 class="text-yellow h4 mt-4">8. Services tiers</h2>
        <ul>
            <li>
                <strong>Carte Google Maps (page Contact) :</strong> la carte n'est pas chargée automatiquement. Elle ne s'affiche
                que si vous cliquez sur « Afficher la carte ». Google reçoit alors des données de connexion (dont votre adresse IP)
                et peut déposer des cookies, selon sa propre
                <a href="https://policies.google.com/privacy?hl=fr" target="_blank" rel="noopener" class="text-yellow">politique de confidentialité</a>.
                Vous pouvez aussi ouvrir l'adresse directement dans Google Maps, dans un nouvel onglet.
            </li>
            <li>
                <strong>WhatsApp :</strong> le bouton WhatsApp ouvre une conversation sur le service de WhatsApp (Meta) uniquement
                si vous cliquez dessus. Aucune donnée n'est transmise à WhatsApp tant que vous ne l'utilisez pas.
            </li>
            @if(config('agency.analytics.plausible_domain'))
                <li>
                    <strong>Mesure d'audience :</strong> nous utilisons Plausible Analytics, un outil sans cookies qui produit des
                    statistiques de fréquentation anonymes (pages vues, provenance). Aucune donnée ne permet de vous identifier.
                </li>
            @elseif(config('agency.analytics.matomo_url') && config('agency.analytics.matomo_site_id'))
                <li>
                    <strong>Mesure d'audience :</strong> nous utilisons Matomo, configuré sans cookies, pour produire des statistiques
                    de fréquentation anonymes (pages vues, provenance).
                </li>
            @endif
        </ul>

        <p class="text-white-50 mt-5"><small>Dernière mise à jour : {{ \App\Support\Agency::legalUpdatedAt() }}.</small></p>
    </div>
</section>
@endsection
