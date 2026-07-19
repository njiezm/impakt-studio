@component('mail::message')
# Merci {{ $contact->name }} !

Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais (généralement sous 24 à 48h ouvrées).

**Récapitulatif de votre demande :**

- **Service :** {{ $contact->project_type_label }}
@if($contact->company)
- **Entreprise :** {{ $contact->company }}
@endif

@component('mail::panel')
{{ $contact->message }}
@endcomponent

En attendant, découvrez nos réalisations 👇

@component('mail::button', ['url' => route('portfolio')])
Voir nos réalisations
@endcomponent

À très vite,
L'équipe {{ config('agency.name') }}
📞 {{ config('agency.phone') }}

@endcomponent
