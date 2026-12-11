@extends('layouts.app')

@section('title', 'Désinscription — ' . config('agency.name'))
@section('meta_description', 'Vous avez été désinscrit de la newsletter.')
@section('robots', 'noindex, nofollow')

@section('content')
<section class="d-flex align-items-center justify-content-center text-center" style="min-height: 70vh;">
    <div class="container">
        <i class="bi bi-check-circle-fill text-yellow" style="font-size: 4rem;"></i>
        <h1 class="display-5 text-white mt-3">Vous êtes désinscrit(e)</h1>
        <p class="fs-5 text-white-50 mb-4">L'adresse <strong>{{ $subscriber->email }}</strong> ne recevra plus notre newsletter.</p>
        <a href="{{ route('home') }}" class="btn-impakt hover-target">Retour à l'accueil</a>
    </div>
</section>
@endsection
