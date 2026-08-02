<?php

/*
|--------------------------------------------------------------------------
| Charte graphique IMPAKT STUDIO (source unique de vérité)
|--------------------------------------------------------------------------
| Extraite du logo (public/images/logo.png) et des styles du site.
| Consommée par la page /kit/communication (aperçus + exports PNG/vidéo).
| Modifiez UNIQUEMENT ce fichier pour faire évoluer l'identité visuelle.
*/

return [
    // ------------------------------------------------------------------
    // Couleurs
    // ------------------------------------------------------------------
    'colors' => [
        'primary' => [
            [
                'key'   => 'yellow',
                'name'  => 'Jaune IMPAKT',
                'hex'   => '#FFCF1C',
                'rgb'   => '255, 207, 28',
                'cmyk'  => '0, 19, 89, 0',
                'pantone' => 'P 7-8 C (équiv.)',
                'role' => 'Couleur signature. Accents, CTA, surlignages, aplats d’attention.',
                'usage' => 'Max 30 % de la surface. Jamais en corps de texte sur blanc.',
                'on'    => '#0A0A0A',
            ],
            [
                'key'   => 'black',
                'name'  => 'Noir Encre',
                'hex'   => '#0A0A0A',
                'rgb'   => '10, 10, 10',
                'cmyk'  => '0, 0, 0, 96',
                'pantone' => 'Black 6 C (équiv.)',
                'role' => 'Fond dominant, typographie du logo, textes titres.',
                'usage' => 'Fond principal des supports digitaux. Jamais de noir 100 % en quadri.',
                'on'    => '#F0F0F0',
            ],
            [
                'key'   => 'white',
                'name'  => 'Blanc Papier',
                'hex'   => '#FFFFFF',
                'rgb'   => '255, 255, 255',
                'cmyk'  => '0, 0, 0, 0',
                'pantone' => '—',
                'role' => 'Respiration, fond des supports imprimés, pastille du logo.',
                'usage' => 'Obligatoire derrière le logo si le fond est photographique.',
                'on'    => '#0A0A0A',
            ],
        ],
        'secondary' => [
            [
                'key'  => 'dark-grey',
                'name' => 'Gris Studio',
                'hex'  => '#1A1A1A',
                'rgb'  => '26, 26, 26',
                'role' => 'Cartes, modales, surfaces surélevées sur fond noir.',
                'on'   => '#F0F0F0',
            ],
            [
                'key'  => 'text-light',
                'name' => 'Gris Texte',
                'hex'  => '#F0F0F0',
                'rgb'  => '240, 240, 240',
                'role' => 'Corps de texte sur fond noir (contraste AAA).',
                'on'   => '#0A0A0A',
            ],
            [
                'key'  => 'yellow-deep',
                'name' => 'Jaune Profond',
                'hex'  => '#E0AF00',
                'rgb'  => '224, 175, 0',
                'role' => 'Ombres, dégradés et états survolés du jaune signature.',
                'on'   => '#0A0A0A',
            ],
            [
                'key'  => 'whatsapp',
                'name' => 'Vert Contact',
                'hex'  => '#25D366',
                'rgb'  => '37, 211, 102',
                'role' => 'Réservé aux boutons WhatsApp. Hors palette de marque.',
                'on'   => '#0A0A0A',
            ],
        ],
    ],

    // ------------------------------------------------------------------
    // Typographie
    // ------------------------------------------------------------------
    'fonts' => [
        [
            'key'      => 'logo',
            'family'   => 'Fredoka',
            'css'      => "'Fredoka', sans-serif",
            'role'     => 'Logotype',
            'weights'  => '600 · 700',
            'usage'    => 'Exclusivement le mot-symbole « iMPAKT ». Jamais pour du texte courant.',
            'specimen' => 'iMPAKT',
            'files'    => ['fredoka-latin-600-normal.woff2', 'fredoka-latin-700-normal.woff2'],
        ],
        [
            'key'      => 'heading',
            'family'   => 'Space Grotesk',
            'css'      => "'Space Grotesk', sans-serif",
            'role'     => 'Titres & accroches',
            'weights'  => '400 · 700',
            'usage'    => 'Capitales, interlettrage +1 px, graisse 700. Titres et boutons.',
            'specimen' => 'IMPACT VISUEL',
            'files'    => ['space-grotesk-latin-400-normal.woff2', 'space-grotesk-latin-700-normal.woff2'],
        ],
        [
            'key'      => 'body',
            'family'   => 'Inter',
            'css'      => "'Inter', sans-serif",
            'role'     => 'Textes courants',
            'weights'  => '300 · 400 · 600',
            'usage'    => 'Paragraphes, légendes, mentions. Corps 16 px mini en digital, 8 pt en print.',
            'specimen' => 'Branding, production, digital.',
            'files'    => ['inter-latin-400-normal.woff2', 'inter-latin-600-normal.woff2'],
        ],
        [
            'key'      => 'hand',
            'family'   => 'Caveat',
            'css'      => "'Caveat', cursive",
            'role'     => 'Accent manuscrit',
            'weights'  => '700',
            'usage'    => 'Un seul mot ou une courte annotation par support, incliné à -2°.',
            'specimen' => 'créons ensemble !',
            'files'    => ['caveat-latin-700-normal.woff2'],
        ],
    ],

    // ------------------------------------------------------------------
    // Logo — règles d'usage
    // ------------------------------------------------------------------
    'logo' => [
        'file'      => 'images/logo.png',
        'min_width' => '28 mm en print · 120 px en digital',
        'clearspace' => 'Zone de protection = hauteur du « i » de iMPAKT sur les 4 côtés.',
        'do' => [
            'Poser le logo sur blanc, noir ou jaune uni.',
            'Conserver le ratio d’origine (verrouiller les proportions).',
            'Utiliser la pastille blanche arrondie (14 px) sur fond photo ou coloré.',
            'Respecter la zone de protection sur tous les supports.',
        ],
        'dont' => [
            'Recolorer, dégrader ou ajouter une ombre portée.',
            'Étirer, incliner ou pivoter le logotype.',
            'Le poser sur un fond chargé sans pastille de fond.',
            'Recomposer « iMPAKT » avec une autre police que Fredoka.',
        ],
    ],

    // ------------------------------------------------------------------
    // Éléments graphiques récurrents
    // ------------------------------------------------------------------
    'motifs' => [
        ['name' => 'Étiquette autocollante', 'desc' => 'Bloc jaune légèrement pivoté (-3°), coins arrondis 6 px — reprend le badge « AGENCE DE » du logo.'],
        ['name' => 'Soulignement jaune',     'desc' => 'Barre de 2 px sous les liens actifs, s’étire de gauche à droite.'],
        ['name' => 'Titre en contour',       'desc' => 'Capitales évidées, filet 1 px, alternées avec du plein.'],
        ['name' => 'Carte arrondie 20 px',   'desc' => 'Surface gris studio, bordure 2 px qui s’éclaire au survol.'],
        ['name' => 'Polaroid incliné 3°',    'desc' => 'Cadre blanc, marge basse épaisse, visuel jaune.'],
        ['name' => 'Point jaune',            'desc' => 'Ponctuation de marque : le point du « i » repris en pastille.'],
    ],

    // ------------------------------------------------------------------
    // Verbatims de marque réutilisables sur les supports
    // ------------------------------------------------------------------
    'voice' => [
        'baseline'   => 'ON NE FAIT PAS DU BRUIT, ON FAIT DE L’IMPAKT.',
        'signature'  => 'Créons ensemble un impact qui convertit.',
        'services'   => ['Branding', 'Production vidéo', 'Web design', 'Stratégie digitale'],
        'claim'      => 'AGENCE DE COM DIGITALE · MARTINIQUE',
    ],
];
