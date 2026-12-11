@component('mail::message')
# Nouveau message de contact

Vous avez reçu une nouvelle demande via le formulaire du site.

**Nom :** {{ $contact->name }}
**Email :** {{ $contact->email }}
**Téléphone :** {{ $contact->phone ?: '—' }}
**Entreprise :** {{ $contact->company ?: '—' }}
**Service :** {{ $contact->project_type_label }}
**Budget :** {{ $contact->budget_label ?: '—' }}
**Délai souhaité :** {{ $contact->deadline_label ?: '—' }}
**Newsletter :** {{ $contact->newsletter ? 'Oui' : 'Non' }}

@component('mail::panel')
{{ $contact->message }}
@endcomponent

@component('mail::button', ['url' => 'mailto:'.$contact->email])
Répondre
@endcomponent

Reçu le {{ $contact->created_at->format('d/m/Y à H:i') }}.

@endcomponent
