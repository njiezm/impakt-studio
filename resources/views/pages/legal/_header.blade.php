<section class="legal-hero text-center py-5">
    <div class="container">
        <p class="font-hand text-yellow fs-2 mb-0">Informations</p>
        <h1 class="display-4 text-white">{{ $title }}</h1>
    </div>
</section>

@push('styles')
<style>
.legal-hero { background: #0a0a0a; padding-top: 4rem !important; }
.legal-page { background: linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%); color: #d8d8d8; }
.legal-page h2 { font-size: 1.35rem; }
.legal-page p, .legal-page li { line-height: 1.8; }
.legal-page a { word-break: break-word; }
.legal-page ul { padding-left: 1.2rem; }
</style>
@endpush
