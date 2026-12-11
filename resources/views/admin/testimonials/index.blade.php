@extends('admin.layout')

@section('title', 'Témoignages')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-4">
    <h1 class="h3 mb-0">Témoignages</h1>
    <a href="{{ route('admin.testimonials.create') }}" class="btn btn-warning fw-bold"><i class="bi bi-plus-lg me-1"></i> Ajouter un témoignage</a>
</div>

<p class="text-muted small">Seuls les témoignages publiés apparaissent sur le site (accueil). La section est masquée tant qu'aucun n'est publié. Ne publiez que des avis réels, avec l'accord de la personne.</p>

<div class="card p-0">
    <div class="table-responsive">
        <table class="table align-middle mb-0">
            <thead><tr><th>Nom</th><th>Fonction / entreprise</th><th>Extrait</th><th>Note</th><th>Statut</th><th>Ordre</th><th></th></tr></thead>
            <tbody>
            @forelse($testimonials as $t)
                <tr>
                    <td>{{ $t->name }}</td>
                    <td>{{ $t->role ?: '—' }}</td>
                    <td class="small text-muted">{{ \Illuminate\Support\Str::limit($t->content, 70) }}</td>
                    <td>{{ $t->rating ? $t->rating.'/5' : '—' }}</td>
                    <td>
                        @if($t->is_published)
                            <span class="badge bg-success">Publié</span>
                        @else
                            <span class="badge bg-secondary">Brouillon</span>
                        @endif
                    </td>
                    <td>{{ $t->sort_order }}</td>
                    <td class="text-nowrap text-end">
                        <a href="{{ route('admin.testimonials.edit', $t) }}" class="btn btn-sm btn-outline-warning">Éditer</a>
                        <form action="{{ route('admin.testimonials.destroy', $t) }}" method="POST" class="d-inline" onsubmit="return confirm('Supprimer ce témoignage ?');">
                            @csrf @method('DELETE')
                            <button class="btn btn-sm btn-outline-danger">Suppr.</button>
                        </form>
                    </td>
                </tr>
            @empty
                <tr><td colspan="7" class="text-center text-secondary py-4">Aucun témoignage pour le moment.</td></tr>
            @endforelse
            </tbody>
        </table>
    </div>
</div>

<div class="mt-3">{{ $testimonials->links() }}</div>
@endsection
