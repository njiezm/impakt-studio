@extends('layouts.app')

@section('title', 'Kit de communication — Charte graphique & supports | ' . config('agency.name'))
@section('meta_description', 'Charte graphique IMPAKT STUDIO : couleurs, typographies, logo. Supports de communication téléchargeables en PNG (affiche, flyer, carte de visite, chevalet, kakémono) et séquences motion design exportables.')

@push('styles')
    @vite(['resources/css/kit.css'])
    <meta name="robots" content="noindex, follow">
@endpush

@section('content')
@php
    $site = preg_replace('#^https?://#', '', rtrim(url('/'), '/'));
    $kitData = [
        'brand' => $brand,
        'agency' => [
            'name'     => $agency['name'],
            'phone'    => $agency['phone'],
            'email'    => $agency['email'],
            'site'     => $site,
            'city'     => $agency['address']['city'],
            'region'   => $agency['address']['region'],
            'claim'    => $brand['voice']['claim'],
            'baseline' => $brand['voice']['baseline'],
            'services' => $brand['voice']['services'],
        ],
        'assets' => [
            'logo'      => asset($brand['logo']['file']),
            'fontsBase' => asset('fonts/kit') . '/',
        ],
    ];
@endphp

<div class="kit">

    {{-- ============================================================ HERO --}}
    <header class="kit-hero">
        <div class="kit-wrap">
            <span class="kit-sticker">Charte graphique · V1 · 2026</span>
            <h1 class="kit-hero__title">
                Kit de<br>communication<br><em>IMPAKT STUDIO</em>
            </h1>
            <p class="kit-hero__lead">
                Toute l’identité de l’agence au même endroit : couleurs, typographies, règles
                d’usage du logo — et {{ count($brand['motifs']) }} motifs signature. Chaque support
                ci-dessous est généré en vectoriel depuis cette charte, personnalisable en direct,
                puis téléchargeable en PNG haute définition ou en SVG pour l’imprimeur.
            </p>
            <p class="kit-hand">tout est généré à la volée, rien n’est figé →</p>
        </div>
    </header>

    <div id="kitLoader" class="kit-loader">
        <p>Chargement des polices et des visuels de marque…</p>
        <div class="kit-loader__bar"><span></span></div>
    </div>

    {{-- ======================================================= COULEURS --}}
    <section class="kit-section">
        <div class="kit-wrap">
            <div class="kit-section__head">
                <div>
                    <p class="kit-section__num">01 — Palette</p>
                    <h2 class="kit-section__title">Couleurs</h2>
                    <p class="kit-section__intro">
                        Trois couleurs portent l’identité. Le jaune signature ne doit jamais
                        dépasser 30 % de la surface d’un support : c’est un accent, pas un fond.
                        Cliquez sur une valeur pour la copier.
                    </p>
                </div>
            </div>

            <div class="kit-colors">
                @foreach ($brand['colors']['primary'] as $color)
                    <article class="kit-color">
                        <div class="kit-color__chip" style="background: {{ $color['hex'] }}; color: {{ $color['on'] }}">
                            {{ $color['hex'] }}
                        </div>
                        <div class="kit-color__body">
                            <h3 class="kit-color__name">{{ $color['name'] }}</h3>
                            <p class="kit-color__role">{{ $color['role'] }}</p>
                            <div class="kit-color__values">
                                <button type="button" class="kit-copy" data-copy="{{ $color['hex'] }}">{{ $color['hex'] }}</button>
                                <button type="button" class="kit-copy" data-copy="rgb({{ $color['rgb'] }})">RVB {{ $color['rgb'] }}</button>
                                <button type="button" class="kit-copy" data-copy="{{ $color['cmyk'] }}">CMJN {{ $color['cmyk'] }}</button>
                            </div>
                            <p class="kit-color__usage">{{ $color['usage'] }}</p>
                        </div>
                    </article>
                @endforeach
            </div>

            <h3 class="kit-sub">Couleurs secondaires & fonctionnelles</h3>
            <div class="kit-chips">
                @foreach ($brand['colors']['secondary'] as $color)
                    <article class="kit-chip">
                        <div class="kit-chip__swatch" style="background: {{ $color['hex'] }}"></div>
                        <div class="kit-chip__body">
                            <h4 class="kit-chip__name">{{ $color['name'] }}</h4>
                            <button type="button" class="kit-copy" data-copy="{{ $color['hex'] }}">{{ $color['hex'] }}</button>
                            <p class="kit-chip__role">{{ $color['role'] }}</p>
                        </div>
                    </article>
                @endforeach
            </div>
        </div>
    </section>

    {{-- ==================================================== TYPOGRAPHIE --}}
    <section class="kit-section">
        <div class="kit-wrap">
            <div class="kit-section__head">
                <div>
                    <p class="kit-section__num">02 — Typographie</p>
                    <h2 class="kit-section__title">Quatre polices, quatre rôles</h2>
                    <p class="kit-section__intro">
                        Toutes sont hébergées en local (RGPD, performance) et embarquées dans les
                        exports SVG. Aucun mélange en dehors de ces rôles.
                    </p>
                </div>
            </div>

            <div class="kit-type">
                @foreach ($brand['fonts'] as $font)
                    <article class="kit-type__row">
                        <p class="kit-type__specimen" style="font-family: {{ $font['css'] }}; font-weight: 700">
                            {{ $font['specimen'] }}
                        </p>
                        <div class="kit-type__meta">
                            <p class="kit-type__family">{{ $font['family'] }}</p>
                            <p class="kit-type__role">{{ $font['role'] }} · {{ $font['weights'] }}</p>
                            <p class="kit-type__usage">{{ $font['usage'] }}</p>
                            <p class="kit-type__scale">{{ implode(' · ', $font['files']) }}</p>
                        </div>
                    </article>
                @endforeach
            </div>
        </div>
    </section>

    {{-- =========================================================== LOGO --}}
    <section class="kit-section">
        <div class="kit-wrap">
            <div class="kit-section__head">
                <div>
                    <p class="kit-section__num">03 — Logotype</p>
                    <h2 class="kit-section__title">Le logo & ses déclinaisons</h2>
                    <p class="kit-section__intro">
                        {{ $brand['logo']['clearspace'] }}
                        Taille minimale : {{ $brand['logo']['min_width'] }}.
                        Les déclinaisons ci-dessous sont générées depuis le fichier maître.
                    </p>
                </div>
            </div>

            <div class="kit-logos" id="kitLogoPack"></div>

            <div class="kit-rules">
                <div class="kit-rules__col kit-rules__col--do">
                    <h4>À faire</h4>
                    <ul>
                        @foreach ($brand['logo']['do'] as $rule)
                            <li>{{ $rule }}</li>
                        @endforeach
                    </ul>
                </div>
                <div class="kit-rules__col kit-rules__col--dont">
                    <h4>À ne jamais faire</h4>
                    <ul>
                        @foreach ($brand['logo']['dont'] as $rule)
                            <li>{{ $rule }}</li>
                        @endforeach
                    </ul>
                </div>
            </div>

            <h3 class="kit-sub">Motifs signature</h3>
            <div class="kit-motifs">
                @foreach ($brand['motifs'] as $motif)
                    <div class="kit-motif">
                        <strong>{{ $motif['name'] }}</strong>
                        <span>{{ $motif['desc'] }}</span>
                    </div>
                @endforeach
            </div>
        </div>
    </section>

    {{-- ======================================================= SUPPORTS --}}
    <section class="kit-section">
        <div class="kit-wrap">
            <div class="kit-section__head">
                <div>
                    <p class="kit-section__num">04 — Supports</p>
                    <h2 class="kit-section__title">Visuels téléchargeables</h2>
                    <p class="kit-section__intro">
                        Affiches, flyers, cartes de visite, chevalet de table, kakémono, banderole,
                        stickers, badges, posts et stories — en version fond noir, fond blanc ou
                        fond jaune. Modifiez les textes : l’aperçu se met à jour instantanément
                        avant l’export.
                    </p>
                </div>
                <div class="kit-filters">
                    <button type="button" class="kit-btn is-active" data-filter="all">Tous</button>
                    <button type="button" class="kit-btn" data-filter="print">Imprimé</button>
                    <button type="button" class="kit-btn" data-filter="digital">Digital</button>
                    <button type="button" class="kit-btn" data-filter="charte">Charte</button>
                    <button type="button" class="kit-btn" data-filter="clair">Fond blanc</button>
                    <button type="button" class="kit-btn" data-filter="sombre">Fond noir</button>
                </div>
            </div>

            <p class="kit-notice">
                <strong>PNG</strong> : rasterisé à la résolution réelle du support (300 DPI en petit
                format, 100 puis 50 DPI en grand format — la norme pour une lecture à distance).
                <strong>PDF</strong> : une page au format fini exact, prête pour l’imprimeur, sur
                tous les supports en millimètres. <strong>SVG</strong> : vectoriel avec les polices
                incorporées, à privilégier quand l’imprimeur l’accepte.
            </p>

            <p class="kit-batch">
                <button type="button" class="kit-btn kit-btn--solid" data-batch="png">
                    <i class="bi bi-download" aria-hidden="true"></i>
                    Tout télécharger en PNG
                </button>
                <button type="button" class="kit-btn" data-batch="pdf">
                    <i class="bi bi-file-earmark-pdf" aria-hidden="true"></i>
                    Tout télécharger en PDF (imprimés)
                </button>
                <span class="kit-card__size" id="kitCount"></span>
            </p>

            <div class="kit-grid" id="kitSupports"></div>
        </div>
    </section>

    {{-- ========================================================= MOTION --}}
    <section class="kit-section">
        <div class="kit-wrap">
            <div class="kit-section__head">
                <div>
                    <p class="kit-section__num">05 — Motion design</p>
                    <h2 class="kit-section__title">Séquences animées</h2>
                    <p class="kit-section__intro">
                        Neuf habillages construits sur les mêmes règles graphiques : bandeau jaune,
                        anneaux d’impact, typographie cinétique, surlignage au feutre, étiquette
                        autocollante — en versions fond noir et fond blanc. Survolez pour
                        prévisualiser, exportez en vidéo ou en image d’affiche.
                    </p>
                </div>
            </div>

            <p class="kit-notice" id="kitMotionSupport">Détection des capacités vidéo du navigateur…</p>

            <div class="kit-grid" id="kitMotion"></div>
        </div>
    </section>

    {{-- ================================================ NOTES TECHNIQUES --}}
    <section class="kit-section">
        <div class="kit-wrap">
            <div class="kit-section__head">
                <div>
                    <p class="kit-section__num">06 — Fabrication</p>
                    <h2 class="kit-section__title">Ce qu’il faut savoir</h2>
                </div>
            </div>

            <ul class="kit-specs">
                <li>
                    <strong>Fond perdu</strong>
                    Les gabarits sont au format fini. Ajoutez 3 mm de fond perdu sur les quatre
                    côtés dans le formulaire de commande de votre imprimeur.
                </li>
                <li>
                    <strong>Repères de sécurité</strong>
                    Le bouton « Repères » trace la marge de sécurité à l’écran. Ces tracés ne sont
                    jamais inclus dans les fichiers exportés.
                </li>
                <li>
                    <strong>Quadri & noir</strong>
                    Le noir de marque est un #0A0A0A, soit 96 % de noir en CMJN. N’utilisez jamais
                    un noir 100 % à plat sur de grandes surfaces imprimées.
                </li>
                <li>
                    <strong>PDF : ce qu’il contient</strong>
                    Une page au format fini exact, avec une image haute définition (JPEG qualité 96 %)
                    en espace RVB. C’est suffisant pour la quasi-totalité des imprimeurs en ligne.
                    Si le vôtre exige du vectoriel ou du CMJN, envoyez-lui le SVG.
                </li>
                <li>
                    <strong>Fond noir ou fond blanc</strong>
                    Chaque grande famille existe dans les deux tonalités. Alternez-les dans un fil
                    social : le contraste entre deux publications successives crée le rythme.
                </li>
                <li>
                    <strong>Vidéo</strong>
                    L’enregistrement se fait en temps réel dans le navigateur : une séquence de 5 s
                    prend environ 5 s à produire. MP4 sur Chrome et Edge récents, sinon WebM.
                </li>
                <li>
                    <strong>Tout est local</strong>
                    Polices, logo et rendus restent sur votre machine — aucune requête vers un
                    service externe, aucun fichier envoyé sur un serveur.
                </li>
                <li>
                    <strong>Source unique</strong>
                    Couleurs, polices et règles proviennent de <code>config/brand.php</code>.
                    Modifiez ce fichier et toute la page — supports compris — suit.
                </li>
            </ul>
        </div>
    </section>

    <div class="kit-toast" id="kitToast" role="status" aria-live="polite"></div>
</div>
@endsection

@push('scripts')
    <script>window.__KIT__ = @json($kitData);</script>
    @vite(['resources/js/kit.js'])
@endpush
