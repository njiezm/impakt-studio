@extends('admin.layout')

@section('title', $testimonial->exists ? 'Éditer le témoignage' : 'Nouveau témoignage')

@section('content')
@php($isEdit = $testimonial->exists)
<a href="{{ route('admin.testimonials.index') }}" class="d-inline-block mb-3"><i class="bi bi-arrow-left"></i> Retour</a>

<h1 class="h3 mb-4">{{ $isEdit ? 'Éditer : '.$testimonial->name : 'Nouveau témoignage' }}</h1>

@if($errors->any())
    <div class="alert alert-danger"><ul class="mb-0">@foreach($errors->all() as $e)<li>{{ $e }}</li>@endforeach</ul></div>
@endif

<form action="{{ $isEdit ? route('admin.testimonials.update', $testimonial) : route('admin.testimonials.store') }}" method="POST">
    @csrf
    @if($isEdit) @method('PUT') @endif

    <div class="row g-4">
        <div class="col-lg-8">
            <div class="card p-4">
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label" for="name">Nom *</label>
                        <input type="text" name="name" id="name" class="form-control" value="{{ old('name', $testimonial->name) }}" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label" for="role">Fonction / entreprise</label>
                        <input type="text" name="role" id="role" class="form-control" value="{{ old('role', $testimonial->role) }}" placeholder="Gérante, Boutique Exemple">
                    </div>
                </div>
                <div class="mb-0">
                    <label class="form-label" for="content">Témoignage *</label>
                    <textarea name="content" id="content" rows="6" class="form-control" maxlength="2000" required>{{ old('content', $testimonial->content) }}</textarea>
                    <small class="text-muted">Recopiez l'avis tel que le client l'a donné.</small>
                </div>
            </div>
        </div>

        <div class="col-lg-4">
            <div class="card p-4">
                <div class="mb-3">
                    <label class="form-label" for="rating">Note (facultative)</label>
                    <select name="rating" id="rating" class="form-select">
                        <option value="">Pas de note</option>
                        @for($i = 5; $i >= 1; $i--)
                            <option value="{{ $i }}" @selected((string) old('rating', $testimonial->rating) === (string) $i)>{{ $i }} / 5</option>
                        @endfor
                    </select>
                </div>
                <div class="form-check form-switch mb-3">
                    <input class="form-check-input" type="checkbox" name="is_published" id="is_published" value="1" {{ old('is_published', $testimonial->is_published) ? 'checked' : '' }}>
                    <label class="form-check-label" for="is_published">Publié (visible sur le site)</label>
                </div>
                <div class="mb-3">
                    <label class="form-label" for="sort_order">Ordre d'affichage</label>
                    <input type="number" name="sort_order" id="sort_order" class="form-control" value="{{ old('sort_order', $testimonial->sort_order ?? 0) }}" min="0">
                </div>
                <button type="submit" class="btn btn-warning fw-bold w-100">{{ $isEdit ? 'Enregistrer' : 'Ajouter' }}</button>
            </div>
        </div>
    </div>
</form>
@endsection
