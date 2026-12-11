@extends('admin.layout')

@section('title', 'Newsletter')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-4">
    <h1 class="h3 mb-0">Abonnés newsletter</h1>
    <a href="{{ route('admin.newsletter.export') }}" class="btn btn-warning fw-bold"><i class="bi bi-download me-1"></i> Exporter les abonnés actifs (CSV)</a>
</div>

<p class="text-muted small">Double opt-in : une inscription n'est active qu'après le clic sur le lien de confirmation reçu par e-mail. L'export ne contient que les abonnés actifs (confirmés et non désinscrits).</p>

<div class="card p-0">
    <div class="table-responsive">
        <table class="table align-middle mb-0">
            <thead><tr><th>Email</th><th>Source</th><th>Statut</th><th>Inscrit le</th><th></th></tr></thead>
            <tbody>
            @forelse($subscribers as $s)
                <tr>
                    <td><a href="mailto:{{ $s->email }}">{{ $s->email }}</a></td>
                    <td><span class="badge bg-secondary">{{ $s->source }}</span></td>
                    <td>
                        @if($s->unsubscribed_at)
                            <span class="badge bg-danger">Désinscrit</span>
                        @elseif(! $s->confirmed_at)
                            <span class="badge bg-secondary" title="Le lien de confirmation n'a pas encore été cliqué">En attente de confirmation</span>
                        @else
                            <span class="badge bg-success">Abonné</span>
                        @endif
                    </td>
                    <td>{{ $s->created_at->format('d/m/Y H:i') }}</td>
                    <td class="text-nowrap text-end">
                        @if($s->unsubscribed_at)
                            <form action="{{ route('admin.newsletter.resubscribe', $s) }}" method="POST" class="d-inline">
                                @csrf
                                <button class="btn btn-sm btn-outline-success">Réabonner</button>
                            </form>
                        @else
                            <form action="{{ route('admin.newsletter.unsubscribe', $s) }}" method="POST" class="d-inline" onsubmit="return confirm('Désinscrire {{ $s->email }} ?');">
                                @csrf
                                <button class="btn btn-sm btn-outline-warning">Désinscrire</button>
                            </form>
                        @endif
                        <form action="{{ route('admin.newsletter.destroy', $s) }}" method="POST" class="d-inline" onsubmit="return confirm('Supprimer définitivement cet abonné ?');">
                            @csrf @method('DELETE')
                            <button class="btn btn-sm btn-outline-danger">Suppr.</button>
                        </form>
                    </td>
                </tr>
            @empty
                <tr><td colspan="5" class="text-center text-secondary py-4">Aucun abonné.</td></tr>
            @endforelse
            </tbody>
        </table>
    </div>
</div>

<div class="mt-3">{{ $subscribers->links() }}</div>
@endsection
