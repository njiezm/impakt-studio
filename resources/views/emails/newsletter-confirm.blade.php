@component('mail::message')
# Confirmez votre inscription

Vous avez demandé à recevoir la newsletter de **{{ config('agency.name') }}**.

Pour activer votre inscription, cliquez sur le bouton ci-dessous :

@component('mail::button', ['url' => $confirmUrl])
Confirmer mon inscription
@endcomponent

Ce lien est valable 7 jours.

Si vous n'êtes pas à l'origine de cette demande, ignorez simplement cet e-mail : vous ne recevrez rien de notre part.

L'équipe {{ config('agency.name') }}
@endcomponent
