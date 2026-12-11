@extends('admin.layout')

@section('title', $article->exists ? 'Éditer l\'article' : 'Nouvel article')

@section('content')
@php($isEdit = $article->exists)
<a href="{{ route('admin.articles.index') }}" class="d-inline-block mb-3"><i class="bi bi-arrow-left"></i> Retour</a>

<h1 class="h3 mb-4">{{ $isEdit ? 'Éditer : '.$article->title : 'Nouvel article' }}</h1>

@if($errors->any())
    <div class="alert alert-danger"><ul class="mb-0">@foreach($errors->all() as $e)<li>{{ $e }}</li>@endforeach</ul></div>
@endif

<form action="{{ $isEdit ? route('admin.articles.update', $article) : route('admin.articles.store') }}" method="POST" enctype="multipart/form-data">
    @csrf
    @if($isEdit) @method('PUT') @endif

    <div class="row g-4">
        <div class="col-lg-8">
            <div class="card p-4">
                <div class="mb-3">
                    <label class="form-label" for="title">Titre *</label>
                    <input type="text" name="title" id="title" class="form-control" value="{{ old('title', $article->title) }}" required>
                </div>
                <div class="mb-3">
                    <label class="form-label" for="slug">Nom dans l'URL (slug)</label>
                    <div class="input-group">
                        <span class="input-group-text text-muted">…/actualites/</span>
                        <input type="text" name="slug" id="slug" class="form-control" value="{{ old('slug', $article->slug) }}" placeholder="généré automatiquement depuis le titre">
                    </div>
                </div>
                <div class="mb-3">
                    <label class="form-label" for="excerpt">Extrait (affiché dans la liste et sur Google)</label>
                    <textarea name="excerpt" id="excerpt" rows="2" maxlength="300" class="form-control">{{ old('excerpt', $article->excerpt) }}</textarea>
                </div>
                <div class="mb-0">
                    <label class="form-label" for="content">Contenu *</label>
                    <textarea name="content" id="content" rows="16" class="form-control font-monospace" required>{{ old('content', $article->content) }}</textarea>
                    <small class="text-muted">
                        Mise en forme simple (Markdown) : une ligne vide entre deux paragraphes, <code>## Titre</code> pour un intertitre,
                        <code>**gras**</code>, <code>- élément</code> pour une liste, <code>[texte](https://lien)</code> pour un lien.
                    </small>
                </div>
            </div>
        </div>

        <div class="col-lg-4">
            <div class="card p-4 mb-4">
                <label class="form-label" for="image">Image principale</label>
                @if($article->image)
                    <img src="{{ $article->image }}" alt="" class="w-100 rounded mb-2" style="object-fit:cover;max-height:160px;">
                    <label class="d-block small mb-2"><input type="checkbox" name="remove_image" value="1"> Retirer l'image</label>
                @endif
                <input type="file" name="image" id="image" class="form-control" accept="image/jpeg,image/png,image/webp">
                <small class="text-secondary d-block mt-2">JPG, PNG ou WebP. Convertie automatiquement en WebP.</small>
            </div>
            <div class="card p-4">
                <div class="mb-3">
                    <label class="form-label" for="published_at">Date de publication</label>
                    <input type="datetime-local" name="published_at" id="published_at" class="form-control"
                           value="{{ old('published_at', $article->published_at?->copy()->setTimezone(config('agency.timezone'))->format('Y-m-d\TH:i')) }}">
                    <small class="text-muted">Heure de Martinique. Vide = brouillon. Date future = publication programmée.</small>
                </div>
                <button type="button" class="btn btn-outline-secondary btn-sm w-100 mb-3" onclick="document.getElementById('published_at').value = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);">Publier maintenant</button>
                <button type="submit" class="btn btn-warning fw-bold w-100">{{ $isEdit ? 'Enregistrer' : 'Créer l\'article' }}</button>
            </div>
        </div>
    </div>
</form>
@endsection
