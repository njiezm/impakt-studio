@extends('admin.layout')

@section('title', 'Réalisations')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-4">
    <h1 class="h3 mb-0">Réalisations</h1>
    <a href="{{ route('admin.projects.create') }}" class="btn btn-warning fw-bold"><i class="bi bi-plus-lg me-1"></i> Ajouter un projet</a>
</div>

<p class="text-muted small"><i class="bi bi-arrows-move me-1"></i> Glissez-déposez les lignes pour changer l'ordre d'affichage sur le site.</p>
<span id="reorder-status" class="small text-success"></span>

<div class="card p-0">
    <div class="table-responsive">
        <table class="table align-middle mb-0">
            <thead><tr><th></th><th></th><th>Titre</th><th>Catégorie</th><th>Client</th><th>Statut</th><th></th></tr></thead>
            <tbody id="sortable-projects">
            @forelse($projects as $project)
                <tr data-id="{{ $project->id }}">
                    <td class="text-muted" style="cursor:grab;"><i class="bi bi-grip-vertical"></i></td>
                    <td style="width:70px;"><img src="{{ $project->image }}" alt="" style="width:56px;height:40px;object-fit:cover;border-radius:6px;"></td>
                    <td>{{ $project->title }}</td>
                    <td><span class="badge bg-secondary">{{ $project->category_label }}</span></td>
                    <td>{{ $project->client ?: '—' }}</td>
                    <td>
                        @if($project->is_published)
                            <span class="badge bg-success">Publié</span>
                        @else
                            <span class="badge bg-secondary">Brouillon</span>
                        @endif
                        @if($project->featured)
                            <span class="badge bg-warning text-dark" title="Mis en avant sur l'accueil"><i class="bi bi-star-fill"></i> Accueil</span>
                        @endif
                    </td>
                    <td class="text-nowrap">
                        <a href="{{ route('admin.projects.edit', $project) }}" class="btn btn-sm btn-outline-warning">Éditer</a>
                        <a href="{{ route('portfolio.show', $project->slug) }}" target="_blank" class="btn btn-sm btn-outline-secondary">Voir</a>
                        <form action="{{ route('admin.projects.destroy', $project) }}" method="POST" class="d-inline" onsubmit="return confirm('Supprimer ce projet ?');">
                            @csrf @method('DELETE')
                            <button class="btn btn-sm btn-outline-danger">Suppr.</button>
                        </form>
                    </td>
                </tr>
            @empty
                <tr><td colspan="7" class="text-center text-secondary py-4">Aucun projet. Cliquez sur « Ajouter un projet ».</td></tr>
            @endforelse
            </tbody>
        </table>
    </div>
</div>

<div class="mt-3">{{ $projects->links() }}</div>
@endsection

@push('scripts')
<script>
document.addEventListener('DOMContentLoaded', function () {
    var tbody = document.getElementById('sortable-projects');
    if (!tbody || typeof Sortable === 'undefined') return;
    var status = document.getElementById('reorder-status');

    Sortable.create(tbody, {
        handle: '.bi-grip-vertical',
        animation: 150,
        onEnd: function () {
            var ids = Array.from(tbody.querySelectorAll('tr[data-id]')).map(function (tr) {
                return parseInt(tr.getAttribute('data-id'), 10);
            });
            fetch('{{ route('admin.projects.reorder') }}', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': '{{ csrf_token() }}',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ ids: ids })
            }).then(function (r) {
                if (r.ok && status) {
                    status.textContent = '✓ Ordre enregistré';
                    setTimeout(function () { status.textContent = ''; }, 2000);
                }
            });
        }
    });
});
</script>
@endpush
