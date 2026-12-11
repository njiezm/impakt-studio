@extends('admin.layout')

@section('title', 'Actualités')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-4">
    <h1 class="h3 mb-0">Actualités</h1>
    <a href="{{ route('admin.articles.create') }}" class="btn btn-warning fw-bold"><i class="bi bi-plus-lg me-1"></i> Écrire un article</a>
</div>

<p class="text-muted small">Le lien « Actualités » apparaît dans le menu et le pied de page dès qu'un article est publié.</p>

<div class="card p-0">
    <div class="table-responsive">
        <table class="table align-middle mb-0">
            <thead><tr><th>Titre</th><th>Statut</th><th>Publication</th><th></th></tr></thead>
            <tbody>
            @forelse($articles as $article)
                <tr>
                    <td>{{ $article->title }}</td>
                    <td>
                        @if($article->is_published)
                            <span class="badge bg-success">Publié</span>
                        @elseif($article->published_at)
                            <span class="badge bg-info text-dark">Programmé</span>
                        @else
                            <span class="badge bg-secondary">Brouillon</span>
                        @endif
                    </td>
                    <td>{{ $article->published_at ? $article->published_at->copy()->setTimezone(config('agency.timezone'))->format('d/m/Y H:i') : '—' }}</td>
                    <td class="text-nowrap text-end">
                        <a href="{{ route('admin.articles.edit', $article) }}" class="btn btn-sm btn-outline-warning">Éditer</a>
                        @if($article->is_published)
                            <a href="{{ route('articles.show', $article->slug) }}" target="_blank" class="btn btn-sm btn-outline-secondary">Voir</a>
                        @endif
                        <form action="{{ route('admin.articles.destroy', $article) }}" method="POST" class="d-inline" onsubmit="return confirm('Supprimer cet article ?');">
                            @csrf @method('DELETE')
                            <button class="btn btn-sm btn-outline-danger">Suppr.</button>
                        </form>
                    </td>
                </tr>
            @empty
                <tr><td colspan="4" class="text-center text-secondary py-4">Aucun article. Cliquez sur « Écrire un article ».</td></tr>
            @endforelse
            </tbody>
        </table>
    </div>
</div>

<div class="mt-3">{{ $articles->links() }}</div>
@endsection
