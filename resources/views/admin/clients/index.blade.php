@extends('admin.layout')

@section('title', 'Clients')

@section('content')
<h1 class="h3 mb-4">Clients / logos</h1>

<div class="row g-4">
    <div class="col-lg-5">
        <div class="card p-4">
            <h2 class="h6 mb-3">Ajouter un client</h2>
            @if($errors->any())
                <div class="alert alert-danger py-2"><ul class="mb-0">@foreach($errors->all() as $e)<li>{{ $e }}</li>@endforeach</ul></div>
            @endif
            <form action="{{ route('admin.clients.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="mb-3">
                    <label class="form-label" for="name">Nom *</label>
                    <input type="text" name="name" id="name" class="form-control" value="{{ old('name') }}" required>
                </div>
                <div class="mb-3">
                    <label class="form-label" for="url">Site web (optionnel)</label>
                    <input type="url" name="url" id="url" class="form-control" value="{{ old('url') }}" placeholder="https://...">
                </div>
                <div class="mb-3">
                    <label class="form-label" for="logo">Logo *</label>
                    <input type="file" name="logo" id="logo" class="form-control" accept="image/png,image/jpeg,image/webp" required>
                    <small class="text-muted">PNG, JPG ou WebP — 2 Mo max. Idéalement sur fond transparent (PNG). Le SVG n'est pas accepté pour des raisons de sécurité.</small>
                </div>
                <button class="btn btn-warning fw-bold w-100">Ajouter</button>
            </form>
        </div>
    </div>

    <div class="col-lg-7">
        <div class="card p-4">
            <h2 class="h6 mb-3">Clients affichés ({{ $clients->count() }})</h2>
            @if($clients->isEmpty())
                <p class="text-muted mb-0">Aucun client. Les logos apparaîtront sur l'accueil et dans la page Réalisations.</p>
            @else
                <div class="row g-3">
                    @foreach($clients as $client)
                        <div class="col-6 col-md-4">
                            <div class="border rounded p-3 text-center h-100 d-flex flex-column justify-content-between">
                                <div style="height:70px;display:flex;align-items:center;justify-content:center;">
                                    @if($client->logo)
                                        <img src="{{ $client->logo }}" alt="{{ $client->name }}" style="max-height:60px;max-width:100%;">
                                    @else
                                        <span class="text-muted small">—</span>
                                    @endif
                                </div>
                                <div class="small text-truncate mt-2">{{ $client->name }}</div>
                                <form action="{{ route('admin.clients.destroy', $client) }}" method="POST" onsubmit="return confirm('Supprimer ce client ?');" class="mt-2">
                                    @csrf @method('DELETE')
                                    <button class="btn btn-sm btn-outline-danger w-100">Supprimer</button>
                                </form>
                            </div>
                        </div>
                    @endforeach
                </div>
            @endif
        </div>
    </div>
</div>
@endsection
