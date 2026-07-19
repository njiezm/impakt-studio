@extends('admin.layout')

@section('title', $project->exists ? 'Éditer le projet' : 'Nouveau projet')

@section('content')
@php($isEdit = $project->exists)
<a href="{{ route('admin.projects.index') }}" class="d-inline-block mb-3"><i class="bi bi-arrow-left"></i> Retour</a>

<h1 class="h3 mb-4">{{ $isEdit ? 'Éditer : '.$project->title : 'Nouveau projet' }}</h1>

@if($errors->any())
    <div class="alert alert-danger"><ul class="mb-0">@foreach($errors->all() as $e)<li>{{ $e }}</li>@endforeach</ul></div>
@endif

<form action="{{ $isEdit ? route('admin.projects.update', $project) : route('admin.projects.store') }}" method="POST" enctype="multipart/form-data">
    @csrf
    @if($isEdit) @method('PUT') @endif

    <div class="row g-4">
        <div class="col-lg-8">
            <div class="card p-4">
                <div class="mb-3">
                    <label class="form-label" for="title">Titre *</label>
                    <input type="text" name="title" id="title" class="form-control bg-dark text-light border-secondary" value="{{ old('title', $project->title) }}" required>
                </div>

                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label" for="category">Catégorie *</label>
                        <select name="category" id="category" class="form-select bg-dark text-light border-secondary" required>
                            @foreach(\App\Models\Project::CATEGORIES as $key => $label)
                                <option value="{{ $key }}" {{ old('category', $project->category) === $key ? 'selected' : '' }}>{{ $label }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label" for="year">Année</label>
                        <input type="text" name="year" id="year" class="form-control bg-dark text-light border-secondary" value="{{ old('year', $project->year) }}" placeholder="2024">
                    </div>
                </div>

                <div class="mb-3">
                    <label class="form-label" for="client">Client</label>
                    <input type="text" name="client" id="client" class="form-control bg-dark text-light border-secondary" value="{{ old('client', $project->client) }}">
                </div>

                <div class="mb-3">
                    <label class="form-label" for="excerpt">Accroche (courte)</label>
                    <input type="text" name="excerpt" id="excerpt" class="form-control bg-dark text-light border-secondary" value="{{ old('excerpt', $project->excerpt) }}" placeholder="Identité visuelle complète">
                </div>

                <div class="mb-3">
                    <label class="form-label" for="description">Description</label>
                    <textarea name="description" id="description" rows="4" class="form-control bg-dark text-light border-secondary">{{ old('description', $project->description) }}</textarea>
                </div>

                <div class="mb-3">
                    <label class="form-label" for="services">Prestations (une par ligne)</label>
                    <textarea name="services" id="services" rows="4" class="form-control bg-dark text-light border-secondary" placeholder="Logo &amp; identité&#10;Charte graphique&#10;Packaging">{{ old('services', is_array($project->services) ? implode("\n", $project->services) : '') }}</textarea>
                </div>

                <div class="mb-0">
                    <label class="form-label" for="result">Résultat / bénéfice</label>
                    <textarea name="result" id="result" rows="2" class="form-control bg-dark text-light border-secondary">{{ old('result', $project->result) }}</textarea>
                </div>
            </div>
        </div>

        <div class="col-lg-4">
            <div class="card p-4 mb-4">
                <label class="form-label" for="image">Visuel du projet</label>
                @if($project->image_path)
                    <img src="{{ $project->image }}" alt="" class="w-100 rounded mb-2" style="object-fit:cover;max-height:160px;">
                @endif
                <input type="file" name="image" id="image" class="form-control bg-dark text-light border-secondary" accept="image/*">
                <small class="text-secondary d-block mt-2">JPG, PNG ou WebP — 4 Mo max. Laissez vide pour garder l'image actuelle.</small>
            </div>

            <div class="card p-4">
                <div class="form-check form-switch mb-3">
                    <input class="form-check-input" type="checkbox" name="is_published" id="is_published" value="1" {{ old('is_published', $project->is_published) ? 'checked' : '' }}>
                    <label class="form-check-label" for="is_published">Publié (visible sur le site)</label>
                </div>
                <div class="mb-3">
                    <label class="form-label" for="sort_order">Ordre d'affichage</label>
                    <input type="number" name="sort_order" id="sort_order" class="form-control bg-dark text-light border-secondary" value="{{ old('sort_order', $project->sort_order ?? 0) }}" min="0">
                </div>
                <button type="submit" class="btn btn-warning fw-bold w-100">{{ $isEdit ? 'Enregistrer' : 'Publier le projet' }}</button>
            </div>
        </div>
    </div>
</form>
@endsection
