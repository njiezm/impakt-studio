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
    'phone'         => '+596 696 74 22 44',
    'phone_e164'    => '+596696742244',
    'whatsapp'      => '596696742244',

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
    ],
];
