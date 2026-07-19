@extends('admin.layout')

@section('title', 'Réalisations')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-4">
    <h1 class="h3 mb-0">Réalisations</h1>
    <a href="{{ route('admin.projects.create') }}" class="btn btn-warning fw-bold"><i class="bi bi-plus-lg me-1"></i> Ajouter un projet</a>
</div>

<div class="card p-0">
    <div class="table-responsive">
        <table class="table align-middle mb-0">
            <thead><tr><th></th><th>Titre</th><th>Catégorie</th><th>Client</th><th>Statut</th><th></th></tr></thead>
            <tbody>
            @forelse($projects as $project)
                <tr>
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
                    </td>
                    <td class="text-nowrap">
                        <a href="{{ route('admin.projects.edit', $project) }}" class="btn btn-sm btn-outline-warning">Éditer</a>
                        <a href="{{ route('portfolio.show', $project->slug) }}" target="_blank" class="btn btn-sm btn-outline-light">Voir</a>
                        <form action="{{ route('admin.projects.destroy', $project) }}" method="POST" class="d-inline" onsubmit="return confirm('Supprimer ce projet ?');">
                            @csrf @method('DELETE')
                            <button class="btn btn-sm btn-outline-danger">Suppr.</button>
                        </form>
                    </td>
                </tr>
            @empty
                <tr><td colspan="6" class="text-center text-secondary py-4">Aucun projet. Cliquez sur « Ajouter un projet ».</td></tr>
            @endforelse
            </tbody>
        </table>
    </div>
</div>

<div class="mt-3">{{ $projects->links() }}</div>
@endsection
