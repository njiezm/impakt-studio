@extends('layouts.app')

@section('title', 'Erreur serveur (500) — IMPAKT STUDIO')

@section('content')
<section class="d-flex align-items-center justify-content-center text-center" style="min-height: 80vh;">
    <div class="container">
        <p class="font-hand text-yellow" style="font-size: clamp(3rem, 10vw, 7rem);">Aïe !</p>
        <h1 class="display-1 fw-bold text-white mb-3">5<span class="text-yellow">0</span>0</h1>
        <p class="fs-5 text-white-50 mb-4">Une erreur est survenue de notre côté. Nous y travaillons.</p>
        <a href="{{ route('home') }}" class="btn-impakt hover-target" style="text-decoration:none;">Retour à l'accueil</a>
    </div>
</section>
@endsection
