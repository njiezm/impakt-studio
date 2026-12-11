@extends('admin.layout')

@section('title', 'Message de ' . $contact->name)

@section('content')
<a href="{{ route('admin.contacts.index') }}" class="d-inline-block mb-3"><i class="bi bi-arrow-left"></i> Retour</a>

<div class="card p-4">
    <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-4">
        <div>
            <h1 class="h4 mb-1">{{ $contact->name }}</h1>
            <div class="text-secondary">{{ $contact->created_at->format('d/m/Y à H:i') }}</div>
        </div>
        <a href="mailto:{{ $contact->email }}?subject=Re: votre demande" class="btn btn-warning fw-bold"><i class="bi bi-reply me-1"></i> Répondre</a>
    </div>

    <dl class="row">
        <dt class="col-sm-3 text-secondary">Email</dt>
        <dd class="col-sm-9"><a href="mailto:{{ $contact->email }}">{{ $contact->email }}</a></dd>

        <dt class="col-sm-3 text-secondary">Téléphone</dt>
        <dd class="col-sm-9">{{ $contact->phone ?: '—' }}</dd>

        <dt class="col-sm-3 text-secondary">Entreprise</dt>
        <dd class="col-sm-9">{{ $contact->company ?: '—' }}</dd>

        <dt class="col-sm-3 text-secondary">Service</dt>
        <dd class="col-sm-9">{{ $contact->project_type_label }}</dd>

        <dt class="col-sm-3 text-secondary">Budget</dt>
        <dd class="col-sm-9">{{ $contact->budget_label ?: '—' }}</dd>

        <dt class="col-sm-3 text-secondary">Délai souhaité</dt>
        <dd class="col-sm-9">{{ $contact->deadline_label ?: '—' }}</dd>

        <dt class="col-sm-3 text-secondary">Newsletter</dt>
        <dd class="col-sm-9">{{ $contact->newsletter ? 'Oui' : 'Non' }}</dd>

        <dt class="col-sm-3 text-secondary">Adresse IP</dt>
        <dd class="col-sm-9">{{ $contact->ip_address ?: '—' }}</dd>
    </dl>

    <hr class="border-secondary">
    <h2 class="h6 text-secondary">Message</h2>
    <p style="white-space: pre-wrap;">{{ $contact->message }}</p>

    <hr class="border-secondary">
    <form action="{{ route('admin.contacts.destroy', $contact) }}" method="POST" onsubmit="return confirm('Supprimer définitivement ce message ?');">
        @csrf
        @method('DELETE')
        <button class="btn btn-outline-danger btn-sm"><i class="bi bi-trash me-1"></i> Supprimer</button>
    </form>
</div>
@endsection
