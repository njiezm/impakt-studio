@extends('layouts.app')

@section('title', 'Page introuvable (404) — IMPAKT STUDIO')
@section('meta_description', 'La page que vous cherchez est introuvable.')

@section('content')
<section class="d-flex align-items-center justify-content-center text-center" style="min-height: 80vh;">
    <div class="container">
        <p class="font-hand text-yellow" style="font-size: clamp(3rem, 10vw, 7rem);">Oups !</p>
        <h1 class="display-1 fw-bold text-white mb-3">4<span class="text-yellow">0</span>4</h1>
        <p class="fs-5 text-white-50 mb-4">Cette page a disparu dans le vide créatif...</p>
        <a href="{{ route('home') }}" class="btn-impakt hover-target" style="text-decoration:none;">Retour à l'accueil</a>
    </div>
</section>
@endsection
