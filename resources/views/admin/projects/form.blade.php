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
                    <input type="text" name="title" id="title" class="form-control" value="{{ old('title', $project->title) }}" required>
                </div>

                <div class="mb-3">
                    <label class="form-label" for="slug">Nom dans l'URL (slug)</label>
                    <div class="input-group">
                        <span class="input-group-text text-muted">…/portfolio/</span>
                        <input type="text" name="slug" id="slug" class="form-control" value="{{ old('slug', $project->slug) }}" placeholder="généré automatiquement depuis le titre">
                    </div>
                    <small class="text-muted">Laissez vide pour générer automatiquement. Lettres, chiffres et tirets. Modifier ce champ change l'adresse de la page.</small>
                </div>

                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label" for="category">Catégorie *</label>
                        <select name="category" id="category" class="form-select" required>
                            @foreach(\App\Models\Project::CATEGORIES as $key => $label)
                                <option value="{{ $key }}" {{ old('category', $project->category) === $key ? 'selected' : '' }}>{{ $label }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label" for="year">Année</label>
                        <input type="text" name="year" id="year" class="form-control" value="{{ old('year', $project->year) }}" placeholder="2024">
                    </div>
                </div>

                <div class="mb-3">
                    <label class="form-label" for="client">Client</label>
                    <input type="text" name="client" id="client" class="form-control" value="{{ old('client', $project->client) }}">
                </div>

                <div class="mb-3">
                    <label class="form-label" for="excerpt">Accroche (courte)</label>
                    <input type="text" name="excerpt" id="excerpt" class="form-control" value="{{ old('excerpt', $project->excerpt) }}" placeholder="Identité visuelle complète">
                </div>

                <div class="mb-3">
                    <label class="form-label" for="description">Description</label>
                    <textarea name="description" id="description" rows="4" class="form-control">{{ old('description', $project->description) }}</textarea>
                </div>

                <div class="mb-3">
                    <label class="form-label" for="services">Prestations (une par ligne)</label>
                    <textarea name="services" id="services" rows="4" class="form-control" placeholder="Logo &amp; identité&#10;Charte graphique&#10;Packaging">{{ old('services', is_array($project->services) ? implode("\n", $project->services) : '') }}</textarea>
                </div>

                <div class="mb-0">
                    <label class="form-label" for="result">Résultat / bénéfice</label>
                    <textarea name="result" id="result" rows="2" class="form-control">{{ old('result', $project->result) }}</textarea>
                </div>
            </div>
        </div>

        <div class="col-lg-4">
            <div class="card p-4 mb-4">
                <label class="form-label" for="image">Visuel du projet</label>
                @if($project->image_path)
                    <img src="{{ $project->image }}" alt="" class="w-100 rounded mb-2" style="object-fit:cover;max-height:160px;">
                @endif
                <input type="file" name="image" id="image" class="form-control" accept="image/*">
                <small class="text-secondary d-block mt-2">JPG, PNG ou WebP. Convertie automatiquement en WebP carré. Laissez vide pour garder l'image actuelle.</small>
            </div>

            <div class="card p-4 mb-4">
                <label class="form-label" for="gallery_files">Galerie (images supplémentaires)</label>
                @if(!empty($project->gallery_urls))
                    <div class="row g-2 mb-2">
                        @foreach($project->gallery as $path)
                            <div class="col-4">
                                <div class="position-relative">
                                    <img src="{{ \Illuminate\Support\Facades\Storage::disk('public')->url($path) }}" alt="" class="w-100 rounded" style="height:70px;object-fit:cover;">
                                    <label class="d-block small mt-1"><input type="checkbox" name="remove_gallery[]" value="{{ $path }}"> Retirer</label>
                                </div>
                            </div>
                        @endforeach
                    </div>
                @endif
                <input type="file" name="gallery_files[]" id="gallery_files" class="form-control" accept="image/*" multiple>
                <small class="text-secondary d-block mt-2">Plusieurs images possibles. Affichées sur la page du projet.</small>
            </div>

            <div class="card p-4">
                <div class="form-check form-switch mb-3">
                    <input class="form-check-input" type="checkbox" name="is_published" id="is_published" value="1" {{ old('is_published', $project->is_published) ? 'checked' : '' }}>
                    <label class="form-check-label" for="is_published">Publié (visible sur le site)</label>
                </div>
                <div class="form-check form-switch mb-3">
                    <input class="form-check-input" type="checkbox" name="featured" id="featured" value="1" {{ old('featured', $project->featured) ? 'checked' : '' }}>
                    <label class="form-check-label" for="featured">Mis en avant sur l'accueil</label>
                    <small class="d-block text-muted">Les 3 premiers projets publiés et mis en avant s'affichent sur la page d'accueil.</small>
                </div>
                <div class="mb-3">
                    <label class="form-label" for="sort_order">Ordre d'affichage</label>
                    <input type="number" name="sort_order" id="sort_order" class="form-control" value="{{ old('sort_order', $project->sort_order ?? 0) }}" min="0">
                </div>
                <button type="submit" class="btn btn-warning fw-bold w-100">{{ $isEdit ? 'Enregistrer' : 'Publier le projet' }}</button>
            </div>
        </div>
    </div>
</form>
@endsection
