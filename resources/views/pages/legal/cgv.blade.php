@extends('layouts.app')

@section('title', 'Conditions Générales de Vente — ' . config('agency.name'))
@section('meta_description', 'Conditions Générales de Vente (CGV) des prestations IMPAKT STUDIO.')

@section('content')
@include('pages.legal._header', ['title' => 'Conditions Générales de Vente'])

<section class="legal-page py-5">
    <div class="container" style="max-width: 860px;">

        <div class="alert alert-warning">
            <strong>Note :</strong> ce modèle de CGV doit être relu et validé par un professionnel du droit avant mise en ligne
            définitive, afin de l'adapter précisément à votre activité et à vos modalités commerciales.
        </div>

        <h2 class="text-yellow h4 mt-4">Article 1 — Objet et champ d'application</h2>
        <p>
            Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles entre
            {{ config('agency.legal_name') }} (nom commercial {{ config('agency.name') }}), ci-après « le Prestataire »,
            et tout client professionnel, ci-après « le Client », pour toute prestation de communication, branding,
            production audiovisuelle, web design et stratégie digitale.
        </p>

        <h2 class="text-yellow h4 mt-4">Article 2 — Devis et commande</h2>
        <p>
            Toute prestation fait l'objet d'un devis détaillé et gratuit. Le devis est valable 30 jours à compter de son émission.
            La commande est ferme après retour du devis daté, signé et portant la mention « bon pour accord », accompagné le cas
            échéant de l'acompte prévu.
        </p>

        <h2 class="text-yellow h4 mt-4">Article 3 — Tarifs et TVA</h2>
        <p>
            Les prix sont indiqués en euros. {{ config('agency.legal.vat_note') }} : les prestations sont facturées nettes de TVA.
            Sauf mention contraire, les tarifs ne comprennent pas les frais annexes (déplacements, achats de médias, licences,
            polices, images de banque) qui sont refacturés au réel.
        </p>

        <h2 class="text-yellow h4 mt-4">Article 4 — Modalités de paiement</h2>
        <p>
            Sauf accord particulier, un acompte de 30 à 50 % est demandé à la commande, le solde étant dû à la livraison.
            Les factures sont payables à 30 jours. Tout retard de paiement entraîne l'application de pénalités au taux légal en
            vigueur ainsi qu'une indemnité forfaitaire de recouvrement de 40 € (art. L441-10 du Code de commerce).
        </p>

        <h2 class="text-yellow h4 mt-4">Article 5 — Délais et livraison</h2>
        <p>
            Les délais sont donnés à titre indicatif et courent à compter de la réception de l'acompte et de l'ensemble des
            éléments nécessaires à la réalisation (contenus, accès, validations). Le Prestataire ne saurait être tenu responsable
            des retards imputables au Client ou à un cas de force majeure.
        </p>

        <h2 class="text-yellow h4 mt-4">Article 6 — Obligations du Client</h2>
        <p>
            Le Client s'engage à fournir en temps utile l'ensemble des informations et éléments nécessaires, et garantit détenir
            les droits sur les contenus qu'il transmet. Il assume la responsabilité des textes et documents fournis.
        </p>

        <h2 class="text-yellow h4 mt-4">Article 7 — Validation et modifications</h2>
        <p>
            Chaque étape validée par le Client est réputée définitive. Toute demande de modification postérieure à une validation
            ou dépassant le périmètre du devis fera l'objet d'un avenant facturé en supplément.
        </p>

        <h2 class="text-yellow h4 mt-4">Article 8 — Propriété intellectuelle</h2>
        <p>
            Les créations réalisées demeurent la propriété du Prestataire jusqu'au paiement intégral. La cession des droits
            d'exploitation, dans les limites définies au devis, n'intervient qu'après règlement complet. Le Prestataire se
            réserve le droit de mentionner la réalisation dans ses références (portfolio), sauf demande contraire écrite du Client.
        </p>

        <h2 class="text-yellow h4 mt-4">Article 9 — Responsabilité</h2>
        <p>
            La responsabilité du Prestataire est limitée au montant de la prestation concernée. Il ne saurait être tenu
            responsable des dommages indirects (perte de chiffre d'affaires, de clientèle, de données).
        </p>

        <h2 class="text-yellow h4 mt-4">Article 10 — Droit applicable et litiges</h2>
        <p>
            Les présentes CGV sont soumises au droit français. En cas de litige, et à défaut de résolution amiable, compétence
            est attribuée aux tribunaux compétents du ressort du siège du Prestataire.
        </p>

        <p class="text-white-50 mt-5"><small>Dernière mise à jour : {{ now()->format('d/m/Y') }}.</small></p>
    </div>
</section>
@endsection
