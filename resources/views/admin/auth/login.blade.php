<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>Connexion — {{ config('agency.name') }}</title>
    <link rel="icon" type="image/png" href="{{ asset('images/logo.png') }}">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body { background: #f4f4f6; color: #1c1c1e; min-height: 100vh; display: flex; align-items: center; }
        .login-card { background: #fff; border: 1px solid #e6e6e9; border-radius: 18px; max-width: 400px; width: 100%; box-shadow: 0 10px 40px rgba(0,0,0,.06); }
        .form-control:focus { border-color: #ffcf1c; box-shadow: 0 0 0 .2rem rgba(255,207,28,.25); }
        .btn-yellow { background: #ffcf1c; color: #000; font-weight: 700; }
        .btn-yellow:hover { background: #000; color: #ffcf1c; }
    </style>
</head>
<body>
<div class="container">
    <div class="login-card mx-auto p-4 p-md-5">
        <div class="text-center mb-4">
            <img src="{{ asset('images/logo.png') }}" alt="{{ config('agency.name') }}" style="width:170px;max-width:100%;height:auto;">
            <small class="d-block text-muted mt-2" style="letter-spacing:2px;">ESPACE D'ADMINISTRATION</small>
        </div>

        @if($errors->any())
            <div class="alert alert-danger py-2">{{ $errors->first() }}</div>
        @endif

        <form method="POST" action="{{ route('login.attempt') }}">
            @csrf
            <div class="mb-3">
                <label class="form-label" for="email">Email</label>
                <input type="email" name="email" id="email" class="form-control" value="{{ old('email') }}" required autofocus>
            </div>
            <div class="mb-3">
                <label class="form-label" for="password">Mot de passe</label>
                <input type="password" name="password" id="password" class="form-control" required>
            </div>
            <div class="form-check mb-3">
                <input class="form-check-input" type="checkbox" name="remember" id="remember">
                <label class="form-check-label" for="remember">Se souvenir de moi</label>
            </div>
            <button type="submit" class="btn btn-yellow w-100">Se connecter</button>
        </form>
    </div>
</div>
</body>
</html>
