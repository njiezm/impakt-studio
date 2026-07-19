@extends('admin.layout')

@section('title', 'Newsletter')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-4">
    <h1 class="h3 mb-0">Abonnés newsletter</h1>
    <a href="{{ route('admin.newsletter.export') }}" class="btn btn-warning fw-bold"><i class="bi bi-download me-1"></i> Exporter (CSV)</a>
</div>

<div class="card p-0">
    <div class="table-responsive">
        <table class="table align-middle mb-0">
            <thead><tr><th>Email</th><th>Source</th><th>Inscrit le</th></tr></thead>
            <tbody>
            @forelse($subscribers as $s)
                <tr>
                    <td><a href="mailto:{{ $s->email }}">{{ $s->email }}</a></td>
                    <td><span class="badge bg-secondary">{{ $s->source }}</span></td>
                    <td>{{ $s->created_at->format('d/m/Y H:i') }}</td>
                </tr>
            @empty
                <tr><td colspan="3" class="text-center text-secondary py-4">Aucun abonné.</td></tr>
            @endforelse
            </tbody>
        </table>
    </div>
</div>

<div class="mt-3">{{ $subscribers->links() }}</div>
@endsection
