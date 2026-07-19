@extends('layouts.app')

@section('title', 'Nos Réalisations — IMPAKT STUDIO')
@section('meta_description', 'Découvrez les réalisations d\'IMPAKT STUDIO en Martinique : branding, vidéo, web et social media. Des projets créatifs qui marquent les esprits.')

@section('content')
<!-- Section Portfolio -->
<section class="portfolio-section py-5 position-relative overflow-hidden">
    <!-- Éléments décoratifs de fond -->
    <div class="position-absolute top-0 start-0 w-100 h-100">
        <div class="portfolio-bg-shape shape-1"></div>
        <div class="portfolio-bg-shape shape-2"></div>
    </div>

    <div class="container position-relative">
        <div class="text-center mb-5">
            <p class="font-hand text-yellow fs-2 reveal">Ce que nous avons créé</p>
            <h1 class="display-4 text-white mb-4 reveal">Nos <span class="text-yellow">Réalisations</span></h1>
            <p class="text-white-50 fs-5 reveal">Un aperçu de notre créativité en action</p>
        </div>

        <!-- Filtres (dynamiques : seules les catégories présentes s'affichent) -->
        @php($usedCategories = collect($projects)->pluck('category')->unique())
        @if($usedCategories->count() > 1)
        <div class="text-center mb-5 reveal">
            <div class="filter-wrapper">
                <button class="filter-btn active" data-filter="all"><span>Tout</span></button>
                @foreach(\App\Models\Project::CATEGORIES as $key => $label)
                    @if($usedCategories->contains($key))
                        <button class="filter-btn" data-filter="{{ $key }}"><span>{{ $label }}</span></button>
                    @endif
                @endforeach
            </div>
        </div>
        @endif

        <!-- Grille de portfolio (dynamique) -->
        <div class="portfolio-grid" id="portfolio-grid">
            @foreach($projects as $project)
                <div class="portfolio-item reveal" data-category="{{ $project['category'] }}">
                    <div class="portfolio-card">
                        <a href="{{ route('portfolio.show', $project['slug']) }}" class="portfolio-image d-block" aria-label="Voir le projet {{ $project['title'] }}">
                            <img src="{{ $project['image'] }}" alt="{{ $project['title'] }} — {{ $project['category_label'] }}" loading="lazy">
                            <div class="portfolio-overlay">
                                <div class="portfolio-content">
                                    <h3>{{ $project['title'] }}</h3>
                                    <p>{{ $project['excerpt'] }}</p>
                                    <span class="portfolio-link" aria-hidden="true"><i class="bi bi-arrow-right"></i></span>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<!-- Section Notre Processus -->
<section class="process-section py-5 position-relative">
    <div class="container">
        <div class="text-center mb-5">
            <p class="font-hand text-yellow fs-2 reveal">Notre méthode</p>
            <h2 class="display-4 text-white mb-4 reveal">Notre <span class="text-yellow">Processus</span></h2>
            <p class="text-white-50 fs-5 reveal">Une approche structurée pour des résultats exceptionnels</p>
        </div>

        <div class="process-timeline">
            <div class="process-step reveal">
                <div class="process-number">01</div>
                <div class="process-content">
                    <h4 class="text-white">Découverte</h4>
                    <p class="text-white-50">Nous écoutons vos besoins, analysons votre marché et définissons ensemble les objectifs de votre projet.</p>
                </div>
                <div class="process-icon"><i class="bi bi-search"></i></div>
            </div>
            <div class="process-step reveal" data-aos-delay="100">
                <div class="process-number">02</div>
                <div class="process-content">
                    <h4 class="text-white">Stratégie</h4>
                    <p class="text-white-50">Nous élaborons une stratégie créative sur mesure, alignée avec vos objectifs commerciaux et votre marque.</p>
                </div>
                <div class="process-icon"><i class="bi bi-lightbulb"></i></div>
            </div>
            <div class="process-step reveal" data-aos-delay="200">
                <div class="process-number">03</div>
                <div class="process-content">
                    <h4 class="text-white">Création</h4>
                    <p class="text-white-50">Notre équipe créative donne vie à votre projet avec passion et expertise, en suivant les meilleures pratiques.</p>
                </div>
                <div class="process-icon"><i class="bi bi-palette"></i></div>
            </div>
            <div class="process-step reveal" data-aos-delay="300">
                <div class="process-number">04</div>
                <div class="process-content">
                    <h4 class="text-white">Lancement</h4>
                    <p class="text-white-50">Nous déployons votre projet et assurons une transition fluide vers sa nouvelle vie numérique.</p>
                </div>
                <div class="process-icon"><i class="bi bi-rocket"></i></div>
            </div>
        </div>

        @if(!empty($clients) && $clients->count())
        <div class="text-center mb-5 mt-5">
            <p class="font-hand text-yellow fs-2 reveal">Ils nous ont fait confiance</p>
        </div>

        <!-- Logos clients (gérés depuis l'admin) -->
        <div class="clients-logos reveal">
            @foreach($clients as $client)
                <div class="client-logo">
                    @if($client->url)
                        <a href="{{ $client->url }}" target="_blank" rel="noopener" aria-label="{{ $client->name }}">
                            <img src="{{ $client->logo }}" alt="{{ $client->name }}" loading="lazy">
                        </a>
                    @else
                        <img src="{{ $client->logo }}" alt="{{ $client->name }}" loading="lazy">
                    @endif
                </div>
            @endforeach
        </div>
        @endif

        <div class="text-center mt-5 pt-5 reveal">
            <a href="{{ route('contact') }}" class="btn-impakt hover-target" style="text-decoration: none;">Commencer votre projet</a>
        </div>
    </div>
</section>
@endsection

@push('scripts')
<script>
document.addEventListener('DOMContentLoaded', function() {
    // Filtrage du portfolio
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');

            portfolioItems.forEach((item, index) => {
                setTimeout(() => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8) translateY(20px)';
                        setTimeout(() => { item.style.display = 'none'; }, 300);
                    }
                }, index * 50);
            });
        });
    });
});
</script>
@endpush

@push('styles')
<style>
/* Section Portfolio */
.portfolio-section {
    background: linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%);
}

.portfolio-bg-shape {
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    opacity: 0.1;
}

.shape-1 {
    width: 400px; height: 400px;
    background: var(--c-yellow);
    top: -200px; left: -100px;
    animation: float 20s infinite ease-in-out;
}

.shape-2 {
    width: 300px; height: 300px;
    background: var(--c-yellow);
    bottom: -150px; right: -50px;
    animation: float 15s infinite ease-in-out reverse;
}

/* Filtres */
.filter-wrapper {
    display: inline-flex;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 50px;
    padding: 5px;
    backdrop-filter: blur(10px);
    flex-wrap: wrap;
}

.filter-btn {
    background: transparent;
    border: none;
    color: rgba(255, 255, 255, 0.7);
    padding: 10px 25px;
    border-radius: 50px;
    font-weight: 600;
    transition: all 0.3s ease;
    cursor: pointer;
    position: relative;
}

.filter-btn:hover { color: white; }
.filter-btn.active { background: var(--c-yellow); color: var(--c-black); }

/* Grille Portfolio */
.portfolio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 30px;
}

.portfolio-item {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.5s ease;
}

.portfolio-item.reveal { opacity: 1; transform: translateY(0); }

.portfolio-card {
    background: rgba(255, 255, 255, 0.02);
    border-radius: 15px;
    overflow: hidden;
    transition: all 0.4s ease;
    border: 1px solid rgba(255, 255, 255, 0.05);
}

.portfolio-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.portfolio-image {
    position: relative;
    overflow: hidden;
    height: 250px;
}

.portfolio-image img {
    width: 100%; height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.portfolio-card:hover .portfolio-image img { transform: scale(1.1); }

.portfolio-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.75) 100%);
    display: flex;
    align-items: flex-end;
    padding: 20px;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.portfolio-card:hover .portfolio-overlay { opacity: 1; }

.portfolio-content h3 { color: white; font-size: 1.3rem; margin-bottom: 5px; }
.portfolio-content p { color: rgba(255, 255, 255, 0.8); font-size: 0.9rem; margin-bottom: 15px; }

.portfolio-link {
    width: 40px; height: 40px;
    background: var(--c-yellow);
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--c-black);
    transition: all 0.3s ease;
}

.portfolio-card:hover .portfolio-link { transform: translateX(5px); }

/* Section Processus */
.process-section { background: linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%); }

.process-timeline { position: relative; max-width: 800px; margin: 0 auto; }

.process-timeline::before {
    content: '';
    position: absolute;
    left: 50%; top: 0; bottom: 0;
    width: 2px;
    background: linear-gradient(to bottom, var(--c-yellow), transparent);
    transform: translateX(-50%);
}

.process-step { position: relative; padding: 40px 0; display: flex; align-items: center; }
.process-step:nth-child(odd) { flex-direction: row-reverse; }

.process-number {
    position: absolute;
    left: 50%; transform: translateX(-50%);
    width: 60px; height: 60px;
    background: var(--c-yellow);
    color: var(--c-black);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--f-heading);
    font-weight: 900; font-size: 1.5rem;
    z-index: 2;
    box-shadow: 0 0 20px rgba(255, 207, 28, 0.3);
}

.process-content {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 207, 28, 0.1);
    border-radius: 15px;
    padding: 30px;
    width: calc(50% - 40px);
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
}

.process-step:hover .process-content {
    background: rgba(255, 207, 28, 0.05);
    border-color: rgba(255, 207, 28, 0.3);
    transform: scale(1.02);
}

.process-content h4 { color: var(--c-yellow); margin-bottom: 15px; font-size: 1.5rem; }

.process-icon {
    position: absolute;
    left: 50%; transform: translateX(-50%);
    top: 50%; margin-top: 30px;
    width: 40px; height: 40px;
    background: var(--c-dark-grey);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: var(--c-yellow);
    font-size: 1.2rem;
    z-index: 3;
}

@media (max-width: 768px) {
    .portfolio-grid { grid-template-columns: 1fr; }
    .process-timeline::before { left: 30px; }
    .process-step { flex-direction: row !important; padding-left: 80px; }
    .process-number { left: 30px; }
    .process-content { width: calc(100% - 50px); }
    .process-icon { left: 30px; }
}

/* Section logos clients */
.clients-logos {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 60px;
    margin-bottom: 100px;
}

.client-logo { opacity: 0.6; transition: all 0.4s ease; }
.client-logo img { max-height: 60px; width: auto; filter: grayscale(100%); transition: all 0.4s ease; }
.client-logo:hover { opacity: 1; }
.client-logo:hover img { filter: grayscale(0%); transform: scale(1.1); }
</style>
@endpush
