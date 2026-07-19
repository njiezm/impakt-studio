<?php

/*
|--------------------------------------------------------------------------
| Réalisations / Portfolio
|--------------------------------------------------------------------------
| Source unique des projets affichés sur /portfolio et /portfolio/{slug}.
| Pour ajouter un projet : dupliquez un bloc et changez le slug (unique).
| 'image' : chemin dans /public (déposez vos visuels) — un placeholder
| picsum est utilisé en attendant.
*/

return [
    [
        'slug'           => 'marque-tropical',
        'title'          => 'Marque Tropical',
        'category'       => 'branding',
        'category_label' => 'Branding',
        'excerpt'        => 'Identité visuelle complète',
        'client'         => 'Tropical Drinks Co.',
        'date'           => '2024',
        'image'          => 'https://picsum.photos/seed/branding1/800/600.jpg',
        'description'    => "Création complète d'une identité visuelle pour une marque de boissons tropicales : logo, charte graphique, packaging et déclinaisons print & digital.",
        'services'       => ['Logo & identité', 'Charte graphique', 'Packaging', 'Direction artistique'],
        'result'         => 'Une image de marque cohérente et reconnaissable, prête pour un déploiement national.',
    ],
    [
        'slug'           => 'campagne-tv',
        'title'          => 'Campagne TV',
        'category'       => 'video',
        'category_label' => 'Vidéo',
        'excerpt'        => 'Publicité 30 secondes',
        'client'         => 'AutoMax',
        'date'           => '2024',
        'image'          => 'https://picsum.photos/seed/video1/800/600.jpg',
        'description'    => "Production d'une publicité TV de 30 secondes pour une marque automobile : tournage 4K, post-production complète et diffusion nationale.",
        'services'       => ['Écriture & storyboard', 'Tournage 4K', 'Montage & étalonnage', 'Sound design'],
        'result'         => 'Un spot diffusé à l’échelle nationale avec un fort taux de mémorisation.',
    ],
    [
        'slug'           => 'ecommerce-modern',
        'title'          => 'E-Commerce Modern',
        'category'       => 'web',
        'category_label' => 'Web',
        'excerpt'        => 'Site marchand complet',
        'client'         => 'Fashion Store',
        'date'           => '2023',
        'image'          => 'https://picsum.photos/seed/web1/800/600.jpg',
        'description'    => "Développement d'une plateforme e-commerce complète : paiement intégré, gestion des stocks et interface d'administration moderne.",
        'services'       => ['UX/UI Design', 'Développement', 'Paiement en ligne', 'Formation & suivi'],
        'result'         => 'Une boutique en ligne performante et simple à administrer au quotidien.',
    ],
    [
        'slug'           => 'campagne-instagram',
        'title'          => 'Campagne Instagram',
        'category'       => 'social',
        'category_label' => 'Social',
        'excerpt'        => 'Stratégie de contenu',
        'client'         => 'Lifestyle Brand',
        'date'           => '2024',
        'image'          => 'https://picsum.photos/seed/social1/800/600.jpg',
        'description'    => "Stratégie de contenu et création de visuels pour une campagne Instagram : ligne éditoriale, calendrier de publication et community management.",
        'services'       => ['Stratégie social media', 'Création de contenu', 'Community management', 'Reporting'],
        'result'         => 'Une communauté engagée et une croissance régulière de l’audience.',
    ],
    [
        'slug'           => 'startup-tech',
        'title'          => 'Startup Tech',
        'category'       => 'branding',
        'category_label' => 'Branding',
        'excerpt'        => 'Branding complet',
        'client'         => 'Nova Tech',
        'date'           => '2023',
        'image'          => 'https://picsum.photos/seed/branding2/800/600.jpg',
        'description'    => "Création de l'identité de marque d'une startup tech : positionnement, logo, système visuel et supports de communication.",
        'services'       => ['Plateforme de marque', 'Logo & identité', 'Site vitrine', 'Supports de com'],
        'result'         => 'Une marque moderne et différenciante, alignée avec l’ambition de la startup.',
    ],
    [
        'slug'           => 'clip-musical',
        'title'          => 'Clip Musical',
        'category'       => 'video',
        'category_label' => 'Vidéo',
        'excerpt'        => 'Production 4K',
        'client'         => 'Artiste Indépendant',
        'date'           => '2024',
        'image'          => 'https://picsum.photos/seed/video2/800/600.jpg',
        'description'    => "Réalisation d'un clip musical en 4K : conception artistique, tournage multi-caméras et post-production soignée.",
        'services'       => ['Réalisation', 'Tournage 4K', 'Montage', 'Étalonnage'],
        'result'         => 'Un clip à forte identité visuelle, valorisant l’univers de l’artiste.',
    ],
];
