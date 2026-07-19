@extends('admin.layout')

@section('title', 'Messages')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-4">
    <h1 class="h3 mb-0">Messages de contact</h1>
</div>

<form method="GET" class="row g-2 mb-3">
    <div class="col-md-5">
        <input type="search" name="q" value="{{ request('q') }}" class="form-control bg-dark text-light border-secondary" placeholder="Rechercher (nom, email, entreprise)">
    </div>
    <div class="col-auto">
        <div class="form-check mt-2">
            <input type="checkbox" class="form-check-input" name="unread" value="1" id="unread" {{ request('unread') ? 'checked' : '' }} onchange="this.form.submit()">
            <label for="unread" class="form-check-label">Non lus uniquement</label>
        </div>
    </div>
    <div class="col-auto">
        <button class="btn btn-warning fw-bold">Filtrer</button>
    </div>
</form>

<div class="card p-0">
    <div class="table-responsive">
        <table class="table align-middle mb-0">
            <thead><tr><th>Statut</th><th>Nom</th><th>Email</th><th>Service</th><th>Date</th><th></th></tr></thead>
            <tbody>
            @forelse($contacts as $c)
                <tr>
                    <td>@if($c->read_at)<span class="text-secondary"><i class="bi bi-check2-all"></i></span>@else<span class="badge badge-unread">Nouveau</span>@endif</td>
                    <td>{{ $c->name }}</td>
                    <td><a href="mailto:{{ $c->email }}">{{ $c->email }}</a></td>
                    <td>{{ $c->project_type_label }}</td>
                    <td>{{ $c->created_at->format('d/m/Y H:i') }}</td>
                    <td><a href="{{ route('admin.contacts.show', $c) }}">Ouvrir</a></td>
                </tr>
            @empty
                <tr><td colspan="6" class="text-center text-secondary py-4">Aucun message.</td></tr>
            @endforelse
            </tbody>
        </table>
    </div>
</div>

<div class="mt-3">{{ $contacts->links() }}</div>
@endsection
