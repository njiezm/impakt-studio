@extends('layouts.app')

@section('title', 'Inscription confirmée — ' . config('agency.name'))
@section('meta_description', 'Votre inscription à la newsletter est confirmée.')
@section('robots', 'noindex, nofollow')

@section('content')
<section class="d-flex align-items-center justify-content-center text-center" style="min-height: 70vh;">
    <div class="container">
        <i class="bi bi-check-circle-fill text-yellow" style="font-size: 4rem;" aria-hidden="true"></i>
        <h1 class="display-5 text-white mt-3">Inscription confirmée</h1>
        <p class="fs-5 text-white-50 mb-4">L'adresse <strong>{{ $subscriber->email }}</strong> recevra désormais notre newsletter. Merci !</p>
        <a href="{{ route('home') }}" class="btn-impakt hover-target">Retour à l'accueil</a>
    </div>
</section>
@endsection
