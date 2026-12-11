<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>@yield('title', 'Administration') — {{ config('agency.name') }}</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css">
    <style>
        body { background: #f4f4f6; color: #1c1c1e; }
        .admin-sidebar { background: #ffffff; min-height: 100vh; border-right: 1px solid #e6e6e9; }
        .admin-sidebar .nav-link { color: #444; border-radius: 8px; margin-bottom: 4px; text-transform: none; }
        .admin-sidebar .nav-link:hover, .admin-sidebar .nav-link.active { background: #ffcf1c; color: #000 !important; opacity: 1; }
        .card { background: #ffffff; border: 1px solid #e6e6e9; box-shadow: 0 2px 10px rgba(0,0,0,.03); }
        .table { color: #1c1c1e; }
        .table > :not(caption) > * > * { background: transparent; color: #1c1c1e; border-color: #ececef; }
        a { color: #b8930a; }
        .badge-unread { background: #ffcf1c; color: #000; }
        .form-control, .form-select { background: #fff; border-color: #d9d9de; color: #1c1c1e; }
        .form-control:focus, .form-select:focus { border-color: #ffcf1c; box-shadow: 0 0 0 .2rem rgba(255,207,28,.25); }
    </style>
</head>
<body>
<div class="container-fluid">
    <div class="row">
        <aside class="col-lg-2 admin-sidebar p-3">
            <div class="mb-4 text-center">
                <img src="{{ asset('images/logo.png') }}" alt="{{ config('agency.name') }}" style="width:150px;max-width:100%;height:auto;">
                <small class="d-block text-muted mt-1" style="font-size:.6rem;letter-spacing:2px;">ADMINISTRATION</small>
            </div>
            <nav class="nav flex-column">
                <a class="nav-link {{ request()->routeIs('admin.dashboard') ? 'active' : '' }}" href="{{ route('admin.dashboard') }}"><i class="bi bi-speedometer2 me-2"></i>Tableau de bord</a>
                <a class="nav-link {{ request()->routeIs('admin.projects.*') ? 'active' : '' }}" href="{{ route('admin.projects.index') }}"><i class="bi bi-collection me-2"></i>Réalisations</a>
                <a class="nav-link {{ request()->routeIs('admin.clients.*') ? 'active' : '' }}" href="{{ route('admin.clients.index') }}"><i class="bi bi-briefcase me-2"></i>Clients</a>
                <a class="nav-link {{ request()->routeIs('admin.testimonials.*') ? 'active' : '' }}" href="{{ route('admin.testimonials.index') }}"><i class="bi bi-chat-quote me-2"></i>Témoignages</a>
                <a class="nav-link {{ request()->routeIs('admin.articles.*') ? 'active' : '' }}" href="{{ route('admin.articles.index') }}"><i class="bi bi-newspaper me-2"></i>Actualités</a>
                <a class="nav-link {{ request()->routeIs('admin.contacts.*') ? 'active' : '' }}" href="{{ route('admin.contacts.index') }}"><i class="bi bi-envelope me-2"></i>Messages</a>
                <a class="nav-link {{ request()->routeIs('admin.newsletter.*') ? 'active' : '' }}" href="{{ route('admin.newsletter.index') }}"><i class="bi bi-megaphone me-2"></i>Newsletter</a>
                <a class="nav-link mt-4 text-secondary" href="{{ route('home') }}"><i class="bi bi-box-arrow-left me-2"></i>Voir le site</a>
                <form method="POST" action="{{ route('admin.logout') }}" class="mt-2">
                    @csrf
                    <button class="nav-link border-0 bg-transparent text-secondary w-100 text-start"><i class="bi bi-power me-2"></i>Déconnexion</button>
                </form>
            </nav>
        </aside>
        <main class="col-lg-10 p-4">
            @if(session('success'))
                <div class="alert alert-success">{{ session('success') }}</div>
            @endif
            @yield('content')
        </main>
    </div>
</div>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.2/Sortable.min.js"></script>
@stack('scripts')
</body>
</html>
