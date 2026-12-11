<?php

/*
|--------------------------------------------------------------------------
| Informations de l'agence (source unique de vérité)
|--------------------------------------------------------------------------
| Centralise toutes les coordonnées pour éviter les incohérences entre
| le footer, la page contact, les emails, le schema SEO, etc.
| Modifiez UNIQUEMENT ce fichier pour mettre à jour vos coordonnées.
*/

return [
    'name'        => 'IMPAKT STUDIO',
    'legal_name'  => env('AGENCY_LEGAL_NAME', "JIE'N ZAMON"),
    'tagline'     => 'Agence de Communication Digitale en Martinique',

    // Contact
    'email'         => env('AGENCY_EMAIL', 'impakt.studio.mq@gmail.com'),
    'email_contact' => env('AGENCY_EMAIL', 'impakt.studio.mq@gmail.com'),

    // Domaine affiché sur les supports de communication (affiches, flyers, vidéos…).
    // Volontairement indépendant de l'URL d'hébergement : on imprime le domaine
    // commercial, jamais le sous-domaine technique ni l'adresse de développement.
    'site'          => env('AGENCY_SITE', 'impakt-studio.fr'),
    'phone'         => env('AGENCY_PHONE', '+596 696 74 22 44'),
    'phone_e164'    => env('AGENCY_PHONE_E164', '+596696742244'),

    // WhatsApp : numéro au format international SANS « + » ni espaces (ex. 596696123456).
    // Laissez vide (AGENCY_WHATSAPP=) pour masquer le bouton flottant et l'option WhatsApp.
    'whatsapp'      => env('AGENCY_WHATSAPP', '596696742244'),
    'whatsapp_message' => env('AGENCY_WHATSAPP_MESSAGE', "Bonjour IMPAKT STUDIO, je souhaite parler d'un projet."),

    // Lien de prise de rendez-vous (Calendly, Google Agenda, Cal.com…). Masqué si vide.
    'booking_url'   => env('AGENCY_BOOKING_URL', ''),

    // Adresse (source officielle : registre RNE / annuaire-entreprises)
    'address' => [
        'street'      => env('AGENCY_STREET', 'Pointe Lynch'),
        'postal_code' => env('AGENCY_POSTAL_CODE', '97231'),
        'city'        => env('AGENCY_CITY', 'Le Robert'),
        'region'      => 'Martinique',
        'country'     => 'FR',
    ],

    // Coordonnées GPS (Le Robert, Martinique) — ajustez au besoin
    'geo' => [
        'lat' => env('AGENCY_LAT', '14.6769'),
        'lng' => env('AGENCY_LNG', '-60.9447'),
    ],

    // Réseaux sociaux
    'social' => [
        'instagram' => 'https://www.instagram.com/impakt.studio.mq/',
        'linkedin'  => 'https://www.linkedin.com/company/impakt-studio-martinique/',
        'youtube'   => env('AGENCY_YOUTUBE', ''),
    ],

    // Informations légales (source : registre RNE / annuaire-entreprises)
    'legal' => [
        'form'          => env('AGENCY_LEGAL_FORM', 'Entrepreneur individuel (EI)'),
        'director'      => env('AGENCY_DIRECTOR', "Jie'n ZAMON"), // Directeur de la publication
        'siren'         => env('AGENCY_SIREN', '938938529'),
        'siret'         => env('AGENCY_SIRET', '938 938 529 00014'),
        'ape'           => env('AGENCY_APE', '59.11A'),          // Production de films et programmes TV
        'rcs'           => env('AGENCY_RCS', ''),                // EI : non applicable (immatriculée au RNE)
        'vat'           => env('AGENCY_VAT', ''),                // Franchise en base — art. 293 B du CGI
        'vat_note'      => 'TVA non applicable, art. 293 B du CGI',
        'capital'       => env('AGENCY_CAPITAL', ''),            // EI : pas de capital social
        'created_at'    => '25 décembre 2024',
        // Hébergeur
        'host'          => env('AGENCY_HOST', 'o2switch'),
        'host_address'  => env('AGENCY_HOST_ADDRESS', 'Chemin des Pardiaux, 63000 Clermont-Ferrand, France'),
        'host_phone'    => env('AGENCY_HOST_PHONE', '+33 4 44 44 60 40'),
        'host_url'      => 'https://www.o2switch.fr',

        // Date de dernière mise à jour des pages légales (CGV, confidentialité,
        // mentions légales). À modifier à chaque changement de leur contenu.
        'updated_at'    => env('AGENCY_LEGAL_UPDATED_AT', '2026-12-11'),
    ],

    // Fuseau horaire utilisé pour saisir et afficher les dates dans l'admin (la base reste en UTC).
    'timezone' => 'America/Martinique',

    // Date de création de l'agence : sert au calcul automatique des années d'expérience.
    'founded_at' => '2024-12-25',

    // Date de dernière mise à jour du contenu des pages fixes (balise lastmod du sitemap).
    'content_updated_at' => env('AGENCY_CONTENT_UPDATED_AT', '2026-12-11'),

    /*
    |--------------------------------------------------------------------------
    | Chiffres clés (source unique : accueil + page L'Agence)
    |--------------------------------------------------------------------------
    | 'value' => null : valeur calculée automatiquement
    |   - 'years'    : années pleines depuis founded_at
    |   - 'services' : nombre de prestations de config/prestations.php
    | Mettez une valeur vide dans le .env (ex. AGENCY_STAT_PROJECTS=) pour masquer
    | un chiffre. Valeurs à faire confirmer par l'agence.
    */
    'stats' => [
        'projects' => [
            'value'  => env('AGENCY_STAT_PROJECTS', 50),
            'suffix' => '+',
            'label'  => 'Projets livrés',
            'icon'   => 'bi-briefcase-fill',
        ],
        'years' => [
            'value'  => env('AGENCY_STAT_YEARS'),   // null = calcul automatique
            'suffix' => '+',
            'label'  => "An d'expérience",          // mis au pluriel automatiquement
            'label_plural' => "Ans d'expérience",
            'icon'   => 'bi-calendar-check-fill',
        ],
        'services' => [
            'value'  => null,                       // nombre de prestations proposées
            'suffix' => '',
            'label'  => 'Expertises',
            'icon'   => 'bi-stars',
        ],
        'hours' => [
            'value'  => env('AGENCY_STAT_HOURS', 500),
            'suffix' => 'h',
            'label'  => 'De création',
            'icon'   => 'bi-clock-history',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Équipe (page L'Agence)
    |--------------------------------------------------------------------------
    | 'photo' : chemin dans /public. Si le fichier n'existe pas, les initiales
    | s'affichent à la place (aucune image externe).
    */
    'team' => [
        [
            'name'  => "Jie'n Zamon",
            'role'  => 'Fondatrice & Directrice Créative',
            'photo' => 'images/jien.webp',
            'links' => [
                ['icon' => 'bi-globe2', 'label' => 'Site IMPAKT STUDIO', 'url' => '/'],
                ['icon' => 'bi-instagram', 'label' => 'Instagram', 'url' => 'https://www.instagram.com/impakt.studio.mq/'],
            ],
        ],
        [
            'name'  => "N'jie Zamon",
            'role'  => 'Web Designer',
            'photo' => 'images/njie.png',
            'links' => [
                ['icon' => 'bi-linkedin', 'label' => 'LinkedIn', 'url' => 'https://www.linkedin.com/in/n-jie-zamon/'],
                ['icon' => 'bi-globe2', 'label' => 'Site web', 'url' => 'https://njiezm.fr'],
                ['icon' => 'bi-instagram', 'label' => 'Instagram', 'url' => 'https://www.instagram.com/njiezm.fr/'],
            ],
        ],
        [
            'name'  => 'Steve',
            'role'  => 'Photographe',
            'photo' => 'images/steve.webp',    // photo à déposer
            'icon'  => 'bi-camera',
            'links' => [],
        ],
        [
            'name'  => 'Andy',
            'role'  => 'Photographe',
            'photo' => 'images/andy.webp',     // photo à déposer
            'icon'  => 'bi-camera',
            'links' => [],
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Recrutement (bloc « On recrute » de la page L'Agence)
    |--------------------------------------------------------------------------
    | Aucune offre = le bloc propose une candidature spontanée via le formulaire
    | de contact (sujet pré-rempli). Exemple d'offre :
    |   ['title' => 'Monteur vidéo (H/F)', 'type' => 'Freelance', 'url' => null],
    | 'url' facultatif : lien vers l'annonce complète, sinon le formulaire de contact.
    */
    'recruitment' => [
        'offers' => [],
    ],

    /*
    |--------------------------------------------------------------------------
    | Mesure d'audience sans cookies
    |--------------------------------------------------------------------------
    | Rien n'est chargé tant que ces variables sont vides.
    | Plausible : PLAUSIBLE_DOMAIN=impakt-studio.fr (script hébergé par Plausible
    |             ou PLAUSIBLE_SCRIPT_URL pour une instance auto-hébergée).
    | Matomo    : MATOMO_URL=https://stats.exemple.fr/ et MATOMO_SITE_ID=1
    |             (configuré sans cookies : disableCookies).
    */
    'analytics' => [
        'plausible_domain' => env('PLAUSIBLE_DOMAIN', ''),
        'plausible_script' => env('PLAUSIBLE_SCRIPT_URL', 'https://plausible.io/js/script.js'),
        'matomo_url'       => env('MATOMO_URL', ''),
        'matomo_site_id'   => env('MATOMO_SITE_ID', ''),
    ],
];
