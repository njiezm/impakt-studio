<?php

/*
|--------------------------------------------------------------------------
| Prestations (page /services et pages /services/{slug})
|--------------------------------------------------------------------------
| Source unique du contenu des prestations.
| NB : config/services.php est réservé par Laravel aux identifiants des
| services tiers (Postmark, Google…), d'où ce fichier séparé.
|
| Clés d'une prestation :
|   title, short (texte de la carte), icon (Bootstrap Icons), tagline (accroche),
|   intro (paragraphes), deliverables (livrables), steps (déroulé), faq,
|   price_from : prix « à partir de » en euros (null = non affiché),
|   contact_type : type pré-sélectionné dans le formulaire de devis
|                  (clé de App\Models\Contact::PROJECT_TYPES),
|   categories : catégories de réalisations liées (clés de Project::CATEGORIES),
|   external_url : si renseigné, la carte renvoie vers ce site (pas de page dédiée).
|
| Rédaction : aucun chiffre, délai garanti ni prix n'est inventé ici.
*/

return [

    'branding-identite' => [
        'title'        => 'Branding & Identité',
        'icon'         => 'bi-palette-fill',
        'short'        => "Création d'une identité visuelle forte et mémorable qui vous distingue de la concurrence.",
        'tagline'      => 'Une identité qui vous ressemble et que l\'on retient.',
        'meta_description' => "Branding et identité visuelle en Martinique : logo, charte graphique et supports de marque par IMPAKT STUDIO, agence de communication au Robert.",
        'intro'        => [
            "Votre identité visuelle est la première chose que vos clients voient de vous. Nous la construisons avec vous pour qu'elle raconte qui vous êtes et vous distingue de la concurrence.",
            "Du logo à la charte graphique, chaque élément est pensé pour rester cohérent sur tous vos supports : réseaux sociaux, site web, print, signalétique ou vidéo.",
        ],
        'deliverables' => [
            'Logo et ses déclinaisons (couleur, noir et blanc, version réduite)',
            'Palette de couleurs et choix typographiques',
            'Charte graphique pour utiliser votre marque sans vous tromper',
            'Supports de communication : cartes de visite, flyers, affiches, kakémonos',
            'Modèles pour vos réseaux sociaux',
            'Fichiers sources et formats prêts à l\'emploi',
        ],
        'steps' => [
            ['title' => 'Découverte', 'text' => 'Nous écoutons votre histoire, vos valeurs, vos clients et vos objectifs.'],
            ['title' => 'Pistes créatives', 'text' => 'Nous vous présentons des pistes graphiques et nous en choisissons une ensemble.'],
            ['title' => 'Création', 'text' => 'La piste retenue est affinée jusqu\'à votre validation, puis déclinée sur vos supports.'],
            ['title' => 'Livraison', 'text' => 'Vous recevez vos fichiers et votre charte graphique, prêts à être utilisés.'],
        ],
        'faq' => [
            ['q' => 'Combien coûte la création d\'une identité visuelle ?', 'a' => 'Chaque projet est différent. Après un premier échange, nous vous envoyons un devis gratuit et détaillé.'],
            ['q' => 'Pouvez-vous moderniser un logo existant ?', 'a' => 'Oui. Nous pouvons faire évoluer votre logo actuel plutôt que de repartir de zéro, si c\'est ce qui sert le mieux votre marque.'],
            ['q' => 'Quels fichiers vais-je recevoir ?', 'a' => 'Les formats utiles pour l\'écran et l\'impression, ainsi que la charte graphique. La liste exacte est précisée dans le devis.'],
            ['q' => 'Quels sont les délais ?', 'a' => 'Ils dépendent de l\'ampleur du projet et des échanges de validation. Ils sont indiqués dans le devis.'],
        ],
        'price_from'   => null,
        'contact_type' => 'branding',
        'categories'   => ['branding', 'print'],
    ],

    'production-video' => [
        'title'        => 'Production Vidéo',
        'icon'         => 'bi-camera-reels-fill',
        'short'        => 'Vidéos publicitaires, captation vidéo, reels Instagram, stories, TikTok, YouTube Shorts, montage et sous-titrage, contenu social… Des productions qui captivent et convertissent.',
        'tagline'      => 'Des vidéos qui captent l\'attention dès les premières secondes.',
        'meta_description' => "Production vidéo en Martinique : vidéos publicitaires, captation, reels, TikTok, YouTube Shorts, montage et sous-titrage par IMPAKT STUDIO.",
        'intro'        => [
            "La vidéo est le format qui retient le plus l'attention sur les réseaux sociaux. Nous l'imaginons, la tournons et la montons pour qu'elle porte votre message.",
            "Vidéo publicitaire, captation d'événement, reels Instagram, stories, TikTok ou YouTube Shorts : nous adaptons le format et le rythme à l'endroit où votre vidéo sera vue.",
        ],
        'deliverables' => [
            'Vidéos publicitaires',
            'Captation vidéo (événements, coulisses, interviews)',
            'Reels Instagram, stories, TikTok et YouTube Shorts',
            'Montage vidéo et sous-titrage',
            'Animations et habillage graphique (motion design)',
            'Formats adaptés à chaque réseau social',
        ],
        'steps' => [
            ['title' => 'Brief', 'text' => 'Nous définissons ensemble le message, le public visé et les formats de diffusion.'],
            ['title' => 'Préparation', 'text' => 'Idée, script ou déroulé, lieux et planning du tournage.'],
            ['title' => 'Tournage', 'text' => 'Nous captons les images sur place, dans votre entreprise ou en extérieur.'],
            ['title' => 'Montage et livraison', 'text' => 'Montage, sous-titres et habillage, puis livraison dans les formats prévus.'],
        ],
        'faq' => [
            ['q' => 'Combien coûte une vidéo ?', 'a' => 'Le prix dépend de la durée, du nombre de jours de tournage et du montage. Nous vous proposons un devis gratuit et détaillé.'],
            ['q' => 'Ajoutez-vous les sous-titres ?', 'a' => 'Oui, le sous-titrage fait partie de nos prestations. Il est conseillé pour les réseaux sociaux, où beaucoup de vidéos sont regardées sans le son.'],
            ['q' => 'Proposez-vous aussi la photo ?', 'a' => 'Oui, l\'équipe compte des photographes. Précisez-le dans votre demande et nous l\'intégrons au devis.'],
            ['q' => 'Quels sont les délais ?', 'a' => 'Ils dépendent du projet et des disponibilités pour le tournage. Ils sont indiqués dans le devis.'],
        ],
        'price_from'   => null,
        'contact_type' => 'video',
        'categories'   => ['video', 'motion', 'photo'],
    ],

    'strategie-digitale' => [
        'title'        => 'Stratégie Digitale',
        'icon'         => 'bi-bullseye',
        'short'        => 'Planification stratégique pour maximiser votre impact en ligne et atteindre vos objectifs.',
        'tagline'      => 'Savoir où aller avant de publier.',
        'meta_description' => "Stratégie digitale en Martinique : objectifs, cibles, canaux et plan d'action pour votre présence en ligne, par IMPAKT STUDIO.",
        'intro'        => [
            "Publier sans plan, c'est dépenser du temps et de l'énergie sans savoir ce que cela rapporte. Nous vous aidons à définir où vous voulez aller et comment y arriver.",
            "Ensemble, nous clarifions vos objectifs, vos cibles et les canaux les plus utiles pour vous, puis nous construisons un plan d'action concret.",
        ],
        'deliverables' => [
            'État des lieux de votre présence en ligne',
            'Définition des objectifs et des cibles',
            'Choix des canaux adaptés (réseaux sociaux, site web, campagnes)',
            'Ligne éditoriale et calendrier de publication',
            'Plan d\'action et indicateurs à suivre',
        ],
        'steps' => [
            ['title' => 'Découverte', 'text' => 'Nous écoutons vos besoins, analysons votre marché et définissons ensemble vos objectifs.'],
            ['title' => 'Analyse', 'text' => 'Nous regardons ce qui fonctionne déjà et ce qui peut être amélioré.'],
            ['title' => 'Stratégie', 'text' => 'Nous élaborons une stratégie sur mesure, alignée avec vos objectifs et votre marque.'],
            ['title' => 'Mise en œuvre', 'text' => 'Nous vous remettons le plan d\'action et pouvons vous accompagner pour l\'appliquer.'],
        ],
        'faq' => [
            ['q' => 'À qui s\'adresse cette prestation ?', 'a' => 'Aux entreprises, commerces, associations et indépendants qui veulent mieux utiliser le digital pour se faire connaître.'],
            ['q' => 'Pouvez-vous aussi appliquer la stratégie ?', 'a' => 'Oui. Nous pouvons prendre en charge la création de contenus, les réseaux sociaux ou les campagnes. Tout est précisé dans le devis.'],
            ['q' => 'Combien cela coûte-t-il ?', 'a' => 'Le prix dépend de l\'ampleur de l\'accompagnement. Nous vous envoyons un devis gratuit après un premier échange.'],
        ],
        'price_from'   => null,
        'contact_type' => 'strategy',
        'categories'   => ['social', 'web'],
    ],

    'web-design' => [
        'title'        => 'Web Design',
        'icon'         => 'bi-globe2',
        'short'        => 'Sites web modernes, responsifs et optimisés pour une expérience utilisateur exceptionnelle.',
        'partner'      => 'NJIEZM.FR',
        'external_url' => 'https://njiezm.fr',
        'contact_type' => 'web',
        'categories'   => ['web'],
        'price_from'   => null,
    ],

    'communication' => [
        'title'        => 'Communication',
        'icon'         => 'bi-megaphone-fill',
        'short'        => 'Campagnes publicitaires créatives et stratégies de communication percutantes.',
        'tagline'      => 'Le bon message, au bon endroit, au bon moment.',
        'meta_description' => "Communication et campagnes publicitaires en Martinique : messages, visuels et supports print et digital par IMPAKT STUDIO.",
        'intro'        => [
            "Lancement d'un produit, ouverture d'un commerce, événement, recrutement : chaque occasion mérite un message clair et des visuels qui se remarquent.",
            "Nous concevons vos campagnes de A à Z, du message aux supports, en print comme en digital.",
        ],
        'deliverables' => [
            'Conception de campagnes publicitaires',
            'Rédaction des messages et accroches',
            'Visuels pour affiches, flyers, kakémonos et réseaux sociaux',
            'Supports imprimés prêts pour l\'imprimeur',
            'Déclinaisons vidéo et animées',
        ],
        'steps' => [
            ['title' => 'Brief', 'text' => 'Objectif de la campagne, public visé, budget et calendrier.'],
            ['title' => 'Concept', 'text' => 'Nous proposons une idée créative et un message.'],
            ['title' => 'Création', 'text' => 'Nous déclinons le concept sur tous les supports prévus.'],
            ['title' => 'Diffusion', 'text' => 'Vous recevez les fichiers prêts à diffuser ou à imprimer.'],
        ],
        'faq' => [
            ['q' => 'Vous occupez-vous de l\'impression ?', 'a' => 'Nous préparons des fichiers prêts pour l\'imprimeur. Les frais d\'impression et d\'achat d\'espaces sont facturés à part, comme indiqué dans nos CGV.'],
            ['q' => 'Pouvez-vous gérer une campagne complète ?', 'a' => 'Oui, du concept aux supports print, digitaux et vidéo. Le périmètre est défini dans le devis.'],
            ['q' => 'Combien coûte une campagne ?', 'a' => 'Cela dépend du nombre de supports et de leur nature. Nous vous envoyons un devis gratuit et détaillé.'],
        ],
        'price_from'   => null,
        'contact_type' => 'communication',
        'categories'   => ['print', 'branding', 'motion'],
    ],

    'social-media' => [
        'title'        => 'Social Media',
        'icon'         => 'bi-instagram',
        'short'        => 'Gestion des réseaux sociaux et création de contenu engageant pour votre communauté.',
        'tagline'      => 'Des réseaux sociaux vivants, sans y passer vos soirées.',
        'meta_description' => "Gestion des réseaux sociaux en Martinique : ligne éditoriale, création de contenus, publication et animation de communauté par IMPAKT STUDIO.",
        'intro'        => [
            "Être présent sur les réseaux sociaux demande du temps et de la régularité. Nous créons et publions des contenus qui donnent envie à votre communauté de vous suivre.",
            "Visuels, vidéos courtes, textes : tout est préparé selon une ligne éditoriale validée avec vous.",
        ],
        'deliverables' => [
            'Ligne éditoriale et calendrier de publication',
            'Création de visuels et de vidéos courtes (reels, stories)',
            'Rédaction des textes de publication',
            'Publication et animation de la communauté',
            'Bilan régulier de vos statistiques',
        ],
        'steps' => [
            ['title' => 'Audit', 'text' => 'Nous faisons le point sur vos comptes et sur ce que font vos concurrents.'],
            ['title' => 'Ligne éditoriale', 'text' => 'Ton, thèmes, rythme de publication : nous fixons les règles ensemble.'],
            ['title' => 'Création', 'text' => 'Nous produisons les contenus et vous les soumettons avant publication.'],
            ['title' => 'Publication et suivi', 'text' => 'Nous publions, échangeons avec votre communauté et suivons les résultats.'],
        ],
        'faq' => [
            ['q' => 'Sur quels réseaux intervenez-vous ?', 'a' => 'Nous choisissons avec vous les réseaux qui touchent vraiment votre clientèle : Instagram, TikTok ou d\'autres selon votre activité.'],
            ['q' => 'Est-ce que je valide les publications ?', 'a' => 'Oui. Les contenus vous sont soumis avant leur publication.'],
            ['q' => 'Combien cela coûte-t-il ?', 'a' => 'Le prix dépend du nombre de réseaux et de publications. Nous vous envoyons un devis gratuit et détaillé.'],
        ],
        'price_from'   => null,
        'contact_type' => 'social',
        'categories'   => ['social', 'video', 'motion'],
    ],

];
