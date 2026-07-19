@component('mail::message')
# Bienvenue ! 🎉

Merci de vous être inscrit(e) à la newsletter de **{{ config('agency.name') }}**.

Vous recevrez nos actualités, conseils et coulisses de nos projets créatifs en Martinique.

@component('mail::button', ['url' => route('portfolio')])
Découvrir nos réalisations
@endcomponent

À bientôt,
L'équipe {{ config('agency.name') }}

<small>Vous ne souhaitez plus recevoir nos emails ? [Se désinscrire en un clic]({{ $unsubscribeUrl }}).</small>
@endcomponent
