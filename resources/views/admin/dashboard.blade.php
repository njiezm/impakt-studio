@extends('admin.layout')

@section('title', 'Tableau de bord')

@section('content')
<h1 class="h3 mb-4">Tableau de bord</h1>

<div class="row g-3 mb-4">
    <div class="col-md-4">
        <div class="card p-4">
            <div class="text-secondary small text-uppercase">Messages reçus</div>
            <div class="display-6 fw-bold">{{ $contactsCount }}</div>
        </div>
    </div>
    <div class="col-md-4">
        <div class="card p-4">
            <div class="text-secondary small text-uppercase">Non lus</div>
            <div class="display-6 fw-bold text-warning">{{ $unreadCount }}</div>
        </div>
    </div>
    <div class="col-md-4">
        <div class="card p-4">
            <div class="text-secondary small text-uppercase">Abonnés newsletter</div>
            <div class="display-6 fw-bold">{{ $newsletterCount }}</div>
        </div>
    </div>
</div>

<div class="card p-4">
    <h2 class="h5 mb-3">Derniers messages</h2>
    @if($latest->isEmpty())
        <p class="text-secondary mb-0">Aucun message pour le moment.</p>
    @else
        <div class="table-responsive">
            <table class="table align-middle mb-0">
                <thead><tr><th>Nom</th><th>Service</th><th>Date</th><th></th></tr></thead>
                <tbody>
                @foreach($latest as $c)
                    <tr>
                        <td>{{ $c->name }} @unless($c->read_at)<span class="badge badge-unread ms-1">Nouveau</span>@endunless</td>
                        <td>{{ $c->project_type_label }}</td>
                        <td>{{ $c->created_at->format('d/m/Y H:i') }}</td>
                        <td><a href="{{ route('admin.contacts.show', $c) }}">Voir</a></td>
                    </tr>
                @endforeach
                </tbody>
            </table>
        </div>
    @endif
</div>
@endsection
