/*
 |----------------------------------------------------------------------
 | Supports du kit de communication IMPAKT STUDIO
 |----------------------------------------------------------------------
 | Chaque support est un gabarit vectoriel paramétrable :
 |   unit  : 'mm' pour l'imprimé (export calculé en DPI réels), 'px' pour le digital
 |   tone  : 'sombre' (fond noir) ou 'clair' (fond blanc)
 |   fields: contenus éditables depuis l'interface
 |   build : renvoie le contenu SVG (le <svg> englobant est ajouté par render.js)
 |
 | Les largeurs de texte sont mesurées au canvas (textFit / marker) : un contenu
 | rallongé par l'utilisateur réduit son corps au lieu de déborder du cadre.
 */

import {
    C, F, r, text, textFit, headline, marker, sticker, logotype, logoAt, logoH,
    card, rule, dot, blob, qrPlaceholder, foldLine, wrap, measureText,
} from './primitives.js';

/* Petits utilitaires de mise en page partagés par plusieurs supports ---- */

/** Bande de pied de page jaune avec les coordonnées essentielles. */
const footBar = (w, y, h, ag, fs) =>
    rule({ x: 0, y, w, h, fill: C.yellow })
    + textFit(`${ag.site}  ·  ${ag.phone}  ·  ${ag.city}`, {
        x: w / 2, y: y + h * 0.63, fs, ff: F.head, w: 700, fill: C.black,
        anchor: 'middle', ls: fs * 0.12, up: true, lh: 1, maxWidth: w * 0.9,
    });

/** Ligne d'expertises séparées par des points de marque. */
const servicesRow = (services, o) =>
    textFit(services.join('  ·  '), { up: true, w: 600, ff: F.body, ...o });

/** Puce « point jaune + libellé », utilisée sur les supports clairs. */
const bullet = (label, o) => {
    const { x, y, fs, fill = C.black, gap = fs * 1.1 } = o;
    return dot({ cx: x + fs * 0.3, cy: y - fs * 0.3, rad: fs * 0.3 })
        + textFit(label, { x: x + gap, y, fs, ff: F.head, w: 700, fill, up: true, ls: fs * 0.02, lh: 1, maxWidth: o.maxWidth });
};

export const TEMPLATES = [
    /* =================================================================
     | AFFICHE A3 — fond sombre
     ================================================================= */
    {
        id: 'affiche-a3',
        name: 'Affiche A3',
        family: 'Affiche',
        group: 'print', tone: 'sombre',
        unit: 'mm', w: 297, h: 420, dpi: 300, margin: 14,
        dims: '297 × 420 mm — 300 DPI',
        note: 'Fond perdu 3 mm à ajouter à l’impression. Quadri sur couché mat 170 g.',
        fields: [
            { key: 'kicker', label: 'Étiquette', value: 'AGENCE DE COM DIGITALE' },
            { key: 'l1', label: 'Titre — ligne 1', value: 'ON NE FAIT' },
            { key: 'l2', label: 'Titre — ligne 2 (contour)', value: 'PAS DU BRUIT.' },
            { key: 'l3', label: 'Titre — ligne 3', value: 'ON FAIT DE' },
            { key: 'l4', label: 'Titre — ligne 4 (jaune)', value: 'L’IMPAKT.' },
            { key: 'accent', label: 'Accent manuscrit', value: 'créons ensemble !' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="297" height="420" fill="${C.black}"/>
            ${blob({ cx: 272, cy: 30, rad: 54 })}
            ${blob({ cx: 24, cy: 300, rad: 44, fill: C.grey })}
            ${sticker({ x: 20, y: 26, w: 120, h: 13.5, label: c.kicker, fs: 6.1 })}
            ${headline(
                [{ t: c.l1 }, { t: c.l2, mode: 'outline' }, { t: c.l3 }, { t: c.l4, mode: 'accent' }],
                { x: 20, y: 172, fs: 29, lh: 1.04, ls: -0.4, maxWidth: 257 },
            )}
            ${text(c.accent, { x: 22, y: 292, fs: 15, ff: F.hand, w: 700, fill: C.yellow, rot: -3, lh: 1 })}
            ${rule({ x: 20, y: 312, w: 257, h: 0.8 })}
            ${servicesRow(ag.services, { x: 20, y: 322, fs: 6.2, fill: C.light, ls: 1.1, maxWidth: 257 })}
            ${logoAt(a, { x: 20, y: 344, w: 92 })}
            ${text(`${ag.phone}\n${ag.email}\n${ag.site}`, {
                x: 277, y: 356, fs: 6.4, lh: 1.55, ff: F.body, w: 400, fill: C.light, anchor: 'end',
            })}
            ${footBar(297, 404, 16, ag, 6.4)}
        `,
    },

    /* =================================================================
     | AFFICHE A3 — fond blanc
     ================================================================= */
    {
        id: 'affiche-a3-claire',
        name: 'Affiche A3 — fond blanc',
        family: 'Affiche',
        group: 'print', tone: 'clair',
        unit: 'mm', w: 297, h: 420, dpi: 300, margin: 14,
        dims: '297 × 420 mm — 300 DPI',
        note: 'Version claire, plus économe en encre. Idéale en affichage intérieur et vitrine.',
        fields: [
            { key: 'kicker', label: 'Étiquette', value: 'MARTINIQUE · DEPUIS 2024' },
            { key: 'l1', label: 'Titre — ligne 1', value: 'VOTRE MARQUE' },
            { key: 'l2', label: 'Titre — ligne 2 (surlignée)', value: 'MÉRITE MIEUX' },
            { key: 'l3', label: 'Titre — ligne 3', value: 'QU’UN LOGO.' },
            { key: 'accent', label: 'Accent manuscrit', value: 'on s’occupe de tout' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="297" height="420" fill="${C.white}"/>
            ${blob({ cx: 276, cy: 26, rad: 50 })}
            ${blob({ cx: 18, cy: 250, rad: 30, fill: '#F2F2F2' })}
            ${sticker({ x: 20, y: 28, w: 122, h: 13.5, label: c.kicker, fs: 5.6, bg: C.black, fg: C.yellow })}
            ${headline(
                [{ t: c.l1 }, { t: c.l2, mode: 'marker' }, { t: c.l3 }],
                { x: 20, y: 176, fs: 28, lh: 1.24, base: C.black, maxWidth: 250 },
            )}
            ${text(c.accent, { x: 22, y: 268, fs: 15, ff: F.hand, w: 700, fill: C.black, rot: -3, lh: 1 })}
            ${rule({ x: 20, y: 286, w: 257, h: 0.8, fill: C.black })}
            ${servicesRow(ag.services, { x: 20, y: 296, fs: 6.2, fill: C.black, ls: 1.1, maxWidth: 257 })}
            ${qrPlaceholder({ x: 224, y: 312, size: 44, bg: C.white, fg: C.black })}
            ${text('SCANNEZ POUR\nVOTRE DEVIS', { x: 206, y: 326, fs: 5.4, lh: 1.35, ff: F.head, w: 700, fill: C.black, anchor: 'end', up: true })}
            ${card({ x: 0, y: 372, w: 297, h: 48, rx: 0, fill: C.black })}
            ${logoAt(a, { x: 20, y: 378, w: 70 })}
            ${text(`${ag.phone}\n${ag.site}`, { x: 277, y: 392, fs: 6.4, lh: 1.55, ff: F.body, w: 600, fill: C.light, anchor: 'end' })}
        `,
    },

    /* =================================================================
     | FLYER A5 — RECTO (jaune)
     ================================================================= */
    {
        id: 'flyer-a5-recto',
        name: 'Flyer A5 — recto',
        family: 'Flyer',
        group: 'print', tone: 'jaune',
        unit: 'mm', w: 148, h: 210, dpi: 300, margin: 8,
        dims: '148 × 210 mm — 300 DPI',
        note: 'Recto du flyer A5. Impression 350 g, pelliculage mat conseillé.',
        fields: [
            { key: 'kicker', label: 'Étiquette', value: 'MARTINIQUE' },
            { key: 'l1', label: 'Titre — ligne 1', value: 'VOTRE MARQUE' },
            { key: 'l2', label: 'Titre — ligne 2', value: 'MÉRITE' },
            { key: 'l3', label: 'Titre — ligne 3', value: 'MIEUX QU’UN' },
            { key: 'l4', label: 'Titre — ligne 4 (contour)', value: 'LOGO.' },
            { key: 'accent', label: 'Accent manuscrit', value: 'on s’occupe de tout' },
            { key: 'cta', label: 'Appel à l’action', value: 'DEVIS GRATUIT EN 48 H' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="148" height="210" fill="${C.yellow}"/>
            ${blob({ cx: 132, cy: 20, rad: 26, fill: C.black, op: 0.08 })}
            ${sticker({ x: 12, y: 14, w: 52, h: 9, label: c.kicker, fs: 4.4, bg: C.black, fg: C.yellow })}
            ${headline(
                [{ t: c.l1 }, { t: c.l2 }, { t: c.l3 }, { t: c.l4, mode: 'outline' }],
                { x: 12, y: 60, fs: 15.5, lh: 1.05, base: C.black, ls: -0.2, maxWidth: 124 },
            )}
            ${text(c.accent, { x: 13, y: 124, fs: 9.5, ff: F.hand, w: 700, fill: C.black, rot: -3, lh: 1 })}
            ${rule({ x: 12, y: 134, w: 124, h: 0.6, fill: C.black })}
            ${servicesRow(ag.services, { x: 12, y: 142, fs: 4.1, fill: C.black, ls: 0.6, maxWidth: 124 })}
            ${card({ x: 0, y: 152, w: 148, h: 58, rx: 0, fill: C.black })}
            ${logoAt(a, { x: 12, y: 158, w: 52 })}
            ${sticker({ x: 12, y: 192, w: 82, h: 10, label: c.cta, fs: 4.6, rot: -2 })}
            ${qrPlaceholder({ x: 108, y: 162, size: 28, bg: C.white, fg: C.black })}
            ${text('SCANNEZ-MOI', { x: 122, y: 196, fs: 3.2, ff: F.body, w: 600, fill: C.light, anchor: 'middle', ls: 0.6, lh: 1 })}
        `,
    },

    /* =================================================================
     | FLYER A5 — VERSO (sombre)
     ================================================================= */
    {
        id: 'flyer-a5-verso',
        name: 'Flyer A5 — verso',
        family: 'Flyer',
        group: 'print', tone: 'sombre',
        unit: 'mm', w: 148, h: 210, dpi: 300, margin: 8,
        dims: '148 × 210 mm — 300 DPI',
        note: 'Verso du flyer : détail des expertises et coordonnées.',
        fields: [
            { key: 'title', label: 'Titre', value: 'NOS EXPERTISES' },
            { key: 's1', label: 'Expertise 1', value: 'Branding|Identité, logo, charte, positionnement.' },
            { key: 's2', label: 'Expertise 2', value: 'Production vidéo|Tournage, montage, motion design.' },
            { key: 's3', label: 'Expertise 3', value: 'Web design|Sites vitrines, e-commerce, refonte.' },
            { key: 's4', label: 'Expertise 4', value: 'Stratégie digitale|Réseaux sociaux, contenu, publicité.' },
        ],
        build: ({ c, a, ag }) => {
            const rows = [c.s1, c.s2, c.s3, c.s4].map((v) => String(v).split('|'));
            const list = rows
                .map(([title, desc], i) => {
                    const y = 62 + i * 26;
                    return rule({ x: 12, y: y - 12, w: 124, h: 0.35, fill: C.light, op: 0.25 })
                        + text(String(i + 1).padStart(2, '0'), { x: 12, y, fs: 9, ff: F.head, w: 700, fill: C.yellow, lh: 1 })
                        + textFit(title || '', { x: 30, y: y - 1, fs: 7.4, ff: F.head, w: 700, fill: C.white, up: true, ls: 0.2, lh: 1, maxWidth: 104 })
                        + text(wrap(desc || '', 46), { x: 30, y: y + 6.5, fs: 4.3, lh: 1.35, ff: F.body, w: 400, fill: C.light, op: 0.8 });
                })
                .join('');

            return `
                <rect width="148" height="210" fill="${C.black}"/>
                ${blob({ cx: 148, cy: 210, rad: 46, fill: C.grey })}
                ${text(c.title, { x: 12, y: 30, fs: 12, ff: F.head, w: 700, fill: C.white, up: true, ls: -0.2, lh: 1 })}
                ${rule({ x: 12, y: 35, w: 26, h: 1.4 })}
                ${list}
                ${card({ x: 12, y: 172, w: 124, h: 26, rx: 4, fill: C.yellow })}
                ${logotype({ x: 19, y: 187, size: 11, fg: C.black, accent: C.white })}
                ${text(`${ag.phone}\n${ag.email}`, { x: 129, y: 181, fs: 4.4, lh: 1.5, ff: F.body, w: 600, fill: C.black, anchor: 'end' })}
                ${textFit(ag.site, { x: 74, y: 205, fs: 4, ff: F.body, w: 600, fill: C.light, anchor: 'middle', ls: 0.8, up: true, lh: 1, maxWidth: 124 })}
            `;
        },
    },

    /* =================================================================
     | FLYER A5 — fond blanc
     ================================================================= */
    {
        id: 'flyer-a5-clair',
        name: 'Flyer A5 — fond blanc',
        family: 'Flyer',
        group: 'print', tone: 'clair',
        unit: 'mm', w: 148, h: 210, dpi: 300, margin: 8,
        dims: '148 × 210 mm — 300 DPI',
        note: 'Version claire : lisibilité maximale, impression plus économique.',
        fields: [
            { key: 'kicker', label: 'Étiquette', value: 'OFFRE DE LANCEMENT' },
            { key: 'l1', label: 'Titre — ligne 1', value: 'UN SITE QUI' },
            { key: 'l2', label: 'Titre — ligne 2 (surlignée)', value: 'CONVERTIT' },
            { key: 'l3', label: 'Titre — ligne 3', value: 'EN 3 SEMAINES.' },
            { key: 'b1', label: 'Point 1', value: 'Audit offert' },
            { key: 'b2', label: 'Point 2', value: 'Design sur mesure' },
            { key: 'b3', label: 'Point 3', value: 'Référencement inclus' },
            { key: 'cta', label: 'Appel à l’action', value: 'DEVIS GRATUIT EN 48 H' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="148" height="210" fill="${C.white}"/>
            ${blob({ cx: 140, cy: 14, rad: 30 })}
            ${sticker({ x: 12, y: 16, w: 62, h: 9.5, label: c.kicker, fs: 4.2, bg: C.black, fg: C.yellow })}
            ${headline(
                [{ t: c.l1 }, { t: c.l2, mode: 'marker' }, { t: c.l3 }],
                { x: 12, y: 62, fs: 14, lh: 1.28, base: C.black, maxWidth: 120 },
            )}
            ${[c.b1, c.b2, c.b3].map((b, i) => bullet(b, { x: 12, y: 122 + i * 12, fs: 6.4, maxWidth: 110 })).join('')}
            ${text('on s’occupe de tout', { x: 13, y: 172, fs: 8.5, ff: F.hand, w: 700, fill: C.black, rot: -3, lh: 1 })}
            ${qrPlaceholder({ x: 108, y: 118, size: 28, bg: C.white, fg: C.black })}
            ${card({ x: 0, y: 180, w: 148, h: 30, rx: 0, fill: C.black })}
            ${logoAt(a, { x: 12, y: 184, w: 40 })}
            ${sticker({ x: 68, y: 188, w: 68, h: 9.5, label: c.cta, fs: 3.9, rot: -2 })}
            ${textFit(`${ag.phone}  ·  ${ag.site}`, { x: 136, y: 205, fs: 3.4, ff: F.body, w: 600, fill: C.light, anchor: 'end', lh: 1, maxWidth: 68 })}
        `,
    },

    /* =================================================================
     | CARTE DE VISITE — RECTO (sombre)
     ================================================================= */
    {
        id: 'carte-recto',
        name: 'Carte de visite — recto',
        family: 'Carte de visite',
        group: 'print', tone: 'sombre',
        unit: 'mm', w: 85, h: 55, dpi: 300, margin: 5,
        dims: '85 × 55 mm — 300 DPI',
        note: 'Format standard européen. Papier 400 g, angles droits.',
        fields: [
            { key: 'claim', label: 'Signature', value: 'AGENCE DE COM DIGITALE · MARTINIQUE' },
        ],
        build: ({ c, a }) => `
            <rect width="85" height="55" fill="${C.black}"/>
            ${blob({ cx: 82, cy: 53, rad: 16 })}
            ${blob({ cx: 4, cy: 3, rad: 9, fill: C.grey })}
            ${logoAt(a, { x: 10, y: 13, w: 52 })}
            ${rule({ x: 10, y: 42, w: 18, h: 1 })}
            ${textFit(c.claim, { x: 10, y: 49, fs: 2.9, ff: F.body, w: 600, fill: C.light, ls: 0.45, up: true, lh: 1, maxWidth: 62 })}
        `,
    },

    /* =================================================================
     | CARTE DE VISITE — RECTO (fond blanc)
     ================================================================= */
    {
        id: 'carte-recto-claire',
        name: 'Carte de visite — recto blanc',
        family: 'Carte de visite',
        group: 'print', tone: 'clair',
        unit: 'mm', w: 85, h: 55, dpi: 300, margin: 5,
        dims: '85 × 55 mm — 300 DPI',
        note: 'Recto clair : le logo maître sur blanc, sa configuration de référence.',
        fields: [
            { key: 'claim', label: 'Signature', value: 'AGENCE DE COM DIGITALE · MARTINIQUE' },
        ],
        build: ({ c, a }) => `
            <rect width="85" height="55" fill="${C.white}"/>
            ${blob({ cx: 83, cy: 54, rad: 15 })}
            ${logoAt(a, { x: 10, y: 13, w: 52, tone: 'light' })}
            ${rule({ x: 10, y: 42, w: 18, h: 1, fill: C.black })}
            ${textFit(c.claim, { x: 10, y: 49, fs: 2.9, ff: F.body, w: 600, fill: C.black, ls: 0.45, up: true, lh: 1, maxWidth: 58 })}
        `,
    },

    /* =================================================================
     | CARTE DE VISITE — VERSO
     ================================================================= */
    {
        id: 'carte-verso',
        name: 'Carte de visite — verso',
        family: 'Carte de visite',
        group: 'print', tone: 'jaune',
        unit: 'mm', w: 85, h: 55, dpi: 300, margin: 5,
        dims: '85 × 55 mm — 300 DPI',
        note: 'Verso nominatif : dupliquez le gabarit par collaborateur.',
        fields: [
            { key: 'person', label: 'Nom', value: 'JIE’N ZAMON' },
            { key: 'role', label: 'Fonction', value: 'Directeur de création' },
        ],
        build: ({ c, ag }) => `
            <rect width="85" height="55" fill="${C.yellow}"/>
            ${blob({ cx: 3, cy: 52, rad: 13, fill: C.black, op: 0.07 })}
            ${logotype({ x: 8, y: 15, size: 9, fg: C.black, accent: C.white })}
            ${textFit(c.person, { x: 8, y: 30, fs: 6.2, ff: F.head, w: 700, fill: C.black, up: true, ls: -0.05, lh: 1, maxWidth: 62 })}
            ${textFit(c.role, { x: 8, y: 35, fs: 3.4, ff: F.body, w: 400, fill: C.black, op: 0.75, lh: 1, maxWidth: 62 })}
            ${rule({ x: 8, y: 39, w: 14, h: 0.7, fill: C.black })}
            ${text(`${ag.phone}\n${ag.email}\n${ag.site}`, { x: 8, y: 45, fs: 3.2, lh: 1.42, ff: F.body, w: 600, fill: C.black })}
            ${dot({ cx: 77, cy: 47, rad: 2.2, fill: C.black })}
        `,
    },

    /* =================================================================
     | CHEVALET DE TABLE (table tent, 3 volets)
     ================================================================= */
    {
        id: 'chevalet-a5',
        name: 'Chevalet de table',
        family: 'Chevalet',
        group: 'print', tone: 'sombre',
        unit: 'mm', w: 105, h: 320, dpi: 300, margin: 8,
        dims: '105 × 320 mm (2 volets 105 × 148 + patte 24 mm)',
        note: 'Pliage aux traits pointillés. Impression recto sur 350 g, rainage aux plis.',
        fields: [
            { key: 'title', label: 'Volet avant — titre', value: 'SCANNEZ.\nON S’OCCUPE\nDU RESTE.' },
            { key: 'sub', label: 'Volet avant — sous-titre', value: 'Devis gratuit en 48 h' },
            { key: 'back', label: 'Volet arrière — titre', value: 'BRANDING\nVIDÉO\nWEB' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="105" height="320" fill="${C.black}"/>

            <!-- Volet arrière (tête en bas : visible à l'envers une fois plié) -->
            <g transform="rotate(180 52.5 74)">
                ${headline(String(c.back).split('\n').map((t, i) => ({ t, mode: i === 1 ? 'accent' : 'fill' })), { x: 14, y: 46, fs: 13, lh: 1.06, maxWidth: 78 })}
                ${rule({ x: 14, y: 96, w: 22, h: 1 })}
                ${textFit(ag.site, { x: 14, y: 108, fs: 4.6, ff: F.body, w: 600, fill: C.light, ls: 0.8, up: true, lh: 1, maxWidth: 78 })}
                ${logotype({ x: 14, y: 132, size: 9, fg: C.white, accent: C.yellow })}
            </g>

            ${foldLine({ x1: 0, y1: 148, x2: 105, y2: 148 })}

            <!-- Volet avant (face visible) -->
            ${blob({ cx: 100, cy: 156, rad: 22 })}
            ${sticker({ x: 12, y: 158, w: 46, h: 9, label: 'IMPAKT STUDIO', fs: 4.2 })}
            ${headline(String(c.title).split('\n').map((t, i) => ({ t, mode: i === 2 ? 'accent' : 'fill' })), { x: 12, y: 194, fs: 11.5, lh: 1.08, maxWidth: 82 })}
            ${text(c.sub, { x: 13, y: 238, fs: 8, ff: F.hand, w: 700, fill: C.yellow, rot: -3, lh: 1 })}
            ${qrPlaceholder({ x: 12, y: 248, size: 34, bg: C.white, fg: C.black })}
            ${text(`${ag.phone}\n${ag.email}`, { x: 93, y: 258, fs: 4.2, lh: 1.5, ff: F.body, w: 600, fill: C.light, anchor: 'end' })}
            ${logoAt(a, { x: 54, y: 268, w: 40 })}

            ${foldLine({ x1: 0, y1: 296, x2: 105, y2: 296 })}

            <!-- Patte de collage -->
            ${card({ x: 0, y: 296, w: 105, h: 24, rx: 0, fill: C.grey })}
            ${text('PATTE DE COLLAGE — NE PAS IMPRIMER DE VISUEL', {
                x: 52.5, y: 310, fs: 3.2, ff: F.body, w: 600, fill: C.light, op: 0.5, anchor: 'middle', ls: 0.5, lh: 1,
            })}
        `,
    },

    /* =================================================================
     | CHEVALET DE TABLE — fond blanc
     ================================================================= */
    {
        id: 'chevalet-a5-clair',
        name: 'Chevalet de table — blanc',
        family: 'Chevalet',
        group: 'print', tone: 'clair',
        unit: 'mm', w: 105, h: 320, dpi: 300, margin: 8,
        dims: '105 × 320 mm (2 volets 105 × 148 + patte 24 mm)',
        note: 'Version claire pour les tables de restaurant, comptoirs et salons lumineux.',
        fields: [
            { key: 'title', label: 'Volet avant — titre', value: 'ON REND\nVOTRE MARQUE\nVISIBLE.' },
            { key: 'sub', label: 'Volet avant — sous-titre', value: 'scannez, on vous rappelle' },
            { key: 'back', label: 'Volet arrière — titre', value: 'BRANDING\nVIDÉO\nWEB' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="105" height="320" fill="${C.white}"/>

            <g transform="rotate(180 52.5 74)">
                ${headline(String(c.back).split('\n').map((t, i) => ({ t, mode: i === 1 ? 'marker' : 'fill' })), { x: 14, y: 46, fs: 13, lh: 1.24, base: C.black, maxWidth: 78 })}
                ${rule({ x: 14, y: 106, w: 22, h: 1, fill: C.black })}
                ${textFit(ag.site, { x: 14, y: 110, fs: 4.6, ff: F.body, w: 600, fill: C.black, ls: 0.8, up: true, lh: 1, maxWidth: 78 })}
                ${logoAt(a, { x: 14, y: 116, w: 44, tone: 'light' })}
            </g>

            ${foldLine({ x1: 0, y1: 148, x2: 105, y2: 148, color: 'rgba(0,0,0,.3)' })}

            ${blob({ cx: 101, cy: 154, rad: 22 })}
            ${sticker({ x: 12, y: 158, w: 46, h: 9, label: 'IMPAKT STUDIO', fs: 4.2, bg: C.black, fg: C.yellow })}
            ${headline(String(c.title).split('\n').map((t, i) => ({ t, mode: i === 2 ? 'marker' : 'fill' })), { x: 12, y: 194, fs: 11, lh: 1.26, base: C.black, maxWidth: 82 })}
            ${text(c.sub, { x: 13, y: 244, fs: 7.5, ff: F.hand, w: 700, fill: C.black, rot: -3, lh: 1 })}
            ${qrPlaceholder({ x: 12, y: 250, size: 32, bg: C.white, fg: C.black })}
            ${text(`${ag.phone}\n${ag.email}`, { x: 93, y: 258, fs: 4.2, lh: 1.5, ff: F.body, w: 600, fill: C.black, anchor: 'end' })}
            ${logoAt(a, { x: 54, y: 268, w: 40, tone: 'light' })}

            ${foldLine({ x1: 0, y1: 296, x2: 105, y2: 296, color: 'rgba(0,0,0,.3)' })}
            ${card({ x: 0, y: 296, w: 105, h: 24, rx: 0, fill: '#F2F2F2' })}
            ${text('PATTE DE COLLAGE — NE PAS IMPRIMER DE VISUEL', {
                x: 52.5, y: 310, fs: 3.2, ff: F.body, w: 600, fill: C.black, op: 0.45, anchor: 'middle', ls: 0.5, lh: 1,
            })}
        `,
    },

    /* =================================================================
     | KAKÉMONO / ROLL-UP
     ================================================================= */
    {
        id: 'kakemono',
        name: 'Kakémono roll-up',
        family: 'Grand format',
        group: 'print', tone: 'sombre',
        unit: 'mm', w: 850, h: 2000, dpi: 100, margin: 60,
        dims: '850 × 2000 mm — 100 DPI (grand format)',
        note: 'Zone basse de 200 mm masquée par le mécanisme : aucun contenu essentiel sous 1800 mm.',
        fields: [
            { key: 'l1', label: 'Titre — ligne 1', value: 'ON CRÉE' },
            { key: 'l2', label: 'Titre — ligne 2 (contour)', value: 'DES MARQUES' },
            { key: 'l3', label: 'Titre — ligne 3 (jaune)', value: 'QUI MARQUENT.' },
            { key: 'accent', label: 'Accent manuscrit', value: 'parlons de votre projet' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="850" height="2000" fill="${C.black}"/>
            ${blob({ cx: 790, cy: 120, rad: 210 })}
            ${blob({ cx: 40, cy: 1180, rad: 150, fill: C.grey })}
            ${logoAt(a, { x: 60, y: 90, w: 360 })}
            ${sticker({ x: 60, y: 300, w: 420, h: 54, label: ag.claim, fs: 24 })}
            ${headline(
                [{ t: c.l1 }, { t: c.l2, mode: 'outline' }, { t: c.l3, mode: 'accent' }],
                { x: 60, y: 620, fs: 96, lh: 1.05, ls: -2, maxWidth: 730 },
            )}
            ${text(c.accent, { x: 64, y: 920, fs: 62, ff: F.hand, w: 700, fill: C.yellow, rot: -3, lh: 1 })}
            ${rule({ x: 60, y: 966, w: 730, h: 4 })}
            ${[0, 1, 2, 3].map((i) => {
                const y = 1040 + i * 108;
                return text(String(i + 1).padStart(2, '0'), { x: 60, y, fs: 44, ff: F.head, w: 700, fill: C.yellow, lh: 1 })
                    + textFit(ag.services[i] || '', { x: 160, y, fs: 44, ff: F.head, w: 700, fill: C.white, up: true, ls: 1, lh: 1, maxWidth: 630 });
            }).join('')}
            ${card({ x: 60, y: 1450, w: 730, h: 230, rx: 24, fill: C.grey })}
            ${qrPlaceholder({ x: 96, y: 1486, size: 158, bg: C.white, fg: C.black })}
            ${text('SCANNEZ POUR\nVOTRE DEVIS', { x: 290, y: 1540, fs: 34, lh: 1.2, ff: F.head, w: 700, fill: C.yellow, up: true })}
            ${text(`${ag.phone}\n${ag.email}\n${ag.site}`, { x: 290, y: 1620, fs: 24, lh: 1.45, ff: F.body, w: 400, fill: C.light })}
            ${text('ZONE MASQUÉE PAR LE MÉCANISME', {
                x: 425, y: 1900, fs: 20, ff: F.body, w: 600, fill: C.light, op: 0.25, anchor: 'middle', ls: 4, lh: 1,
            })}
        `,
    },

    /* =================================================================
     | KAKÉMONO — fond blanc
     ================================================================= */
    {
        id: 'kakemono-clair',
        name: 'Kakémono roll-up — blanc',
        family: 'Grand format',
        group: 'print', tone: 'clair',
        unit: 'mm', w: 850, h: 2000, dpi: 100, margin: 60,
        dims: '850 × 2000 mm — 100 DPI (grand format)',
        note: 'Version claire : recommandée en stand éclairé et devant un mur sombre.',
        fields: [
            { key: 'l1', label: 'Titre — ligne 1', value: 'ON CRÉE' },
            { key: 'l2', label: 'Titre — ligne 2 (surlignée)', value: 'DES MARQUES' },
            { key: 'l3', label: 'Titre — ligne 3', value: 'QUI MARQUENT.' },
            { key: 'accent', label: 'Accent manuscrit', value: 'parlons de votre projet' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="850" height="2000" fill="${C.white}"/>
            ${blob({ cx: 810, cy: 100, rad: 200 })}
            ${blob({ cx: 20, cy: 1240, rad: 130, fill: '#F2F2F2' })}
            ${logoAt(a, { x: 60, y: 110, w: 360, tone: 'light' })}
            ${sticker({ x: 60, y: 320, w: 420, h: 54, label: ag.claim, fs: 24, bg: C.black, fg: C.yellow })}
            ${headline(
                [{ t: c.l1 }, { t: c.l2, mode: 'marker' }, { t: c.l3 }],
                { x: 60, y: 640, fs: 94, lh: 1.24, base: C.black, maxWidth: 720 },
            )}
            ${text(c.accent, { x: 64, y: 985, fs: 62, ff: F.hand, w: 700, fill: C.black, rot: -3, lh: 1 })}
            ${rule({ x: 60, y: 1026, w: 730, h: 4, fill: C.black })}
            ${[0, 1, 2, 3].map((i) => {
                const y = 1100 + i * 100;
                return dot({ cx: 76, cy: y - 14, rad: 15 })
                    + textFit(ag.services[i] || '', { x: 120, y, fs: 42, ff: F.head, w: 700, fill: C.black, up: true, ls: 1, lh: 1, maxWidth: 660 });
            }).join('')}
            ${card({ x: 60, y: 1480, w: 730, h: 240, rx: 24, fill: C.black })}
            ${qrPlaceholder({ x: 96, y: 1520, size: 158, bg: C.white, fg: C.black })}
            ${text('SCANNEZ POUR\nVOTRE DEVIS', { x: 290, y: 1574, fs: 34, lh: 1.2, ff: F.head, w: 700, fill: C.yellow, up: true })}
            ${text(`${ag.phone}\n${ag.email}\n${ag.site}`, { x: 290, y: 1654, fs: 24, lh: 1.45, ff: F.body, w: 400, fill: C.light })}
            ${text('ZONE MASQUÉE PAR LE MÉCANISME', {
                x: 425, y: 1900, fs: 20, ff: F.body, w: 600, fill: C.black, op: 0.2, anchor: 'middle', ls: 4, lh: 1,
            })}
        `,
    },

    /* =================================================================
     | BANDEROLE / BÂCHE
     ================================================================= */
    {
        id: 'banderole',
        name: 'Banderole bâche',
        family: 'Grand format',
        group: 'print', tone: 'sombre',
        unit: 'mm', w: 3000, h: 1000, dpi: 50, margin: 120,
        dims: '3000 × 1000 mm — 50 DPI (lecture à distance)',
        note: 'Bâche PVC 510 g avec œillets tous les 500 mm : garder 120 mm de marge franche.',
        fields: [
            { key: 'l1', label: 'Titre', value: 'IMPAKT STUDIO' },
            { key: 'l2', label: 'Sous-titre', value: 'BRANDING · VIDÉO · WEB · SOCIAL' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="3000" height="1000" fill="${C.black}"/>
            ${blob({ cx: 2960, cy: 40, rad: 320 })}
            ${blob({ cx: 60, cy: 960, rad: 220, fill: C.grey })}
            ${logoAt(a, { x: 140, y: 320, w: 700 })}
            ${rule({ x: 900, y: 260, w: 5, h: 480, fill: C.yellow })}
            ${textFit(c.l1, { x: 980, y: 470, fs: 190, ff: F.head, w: 700, fill: C.white, up: true, ls: -4, lh: 1, maxWidth: 1900 })}
            ${textFit(c.l2, { x: 985, y: 570, fs: 62, ff: F.body, w: 600, fill: C.yellow, up: true, ls: 8, lh: 1, maxWidth: 1900 })}
            ${text(`${ag.phone}   ·   ${ag.site}`, { x: 985, y: 680, fs: 58, ff: F.body, w: 400, fill: C.light, lh: 1 })}
            ${[500, 1000, 1500, 2000, 2500].map((x) => dot({ cx: x, cy: 30, rad: 14, fill: C.light, op: 0.18 })
                + dot({ cx: x, cy: 970, rad: 14, fill: C.light, op: 0.18 })).join('')}
        `,
    },

    /* =================================================================
     | STICKER ROND
     ================================================================= */
    {
        id: 'sticker-rond',
        name: 'Sticker rond',
        family: 'Goodies',
        group: 'print', tone: 'sombre',
        unit: 'mm', w: 80, h: 80, dpi: 300, margin: 6,
        dims: 'Ø 80 mm — 300 DPI',
        note: 'Découpe circulaire : prévoir 2 mm de débord. Vinyle mat.',
        fields: [
            { key: 'ring', label: 'Texte du cercle', value: 'AGENCE DE COM · MARTINIQUE ·' },
        ],
        build: ({ c, a }) => `
            <defs>
                <path id="ringPath" d="M 40 40 m -30 0 a 30 30 0 1 1 60 0 a 30 30 0 1 1 -60 0"/>
            </defs>
            <circle cx="40" cy="40" r="40" fill="${C.yellow}"/>
            <circle cx="40" cy="40" r="33.5" fill="${C.black}"/>
            <text font-family="${F.body}" font-size="3.5" font-weight="600" fill="${C.yellow}" letter-spacing="1.1">
                <textPath href="#ringPath" startOffset="2%">${String(c.ring).toLocaleUpperCase('fr')}</textPath>
            </text>
            ${logoAt(a, { x: 14, y: 28, w: 52 })}
            ${dot({ cx: 40, cy: 62, rad: 2 })}
        `,
    },

    /* =================================================================
     | BADGE ÉVÉNEMENT
     ================================================================= */
    {
        id: 'badge',
        name: 'Badge événement',
        family: 'Événement',
        group: 'print', tone: 'sombre',
        unit: 'mm', w: 90, h: 130, dpi: 300, margin: 7,
        dims: '90 × 130 mm — 300 DPI',
        note: 'Porte-badge vertical : réserver les 18 mm hauts pour la fente du cordon.',
        fields: [
            { key: 'person', label: 'Nom', value: 'JIE’N ZAMON' },
            { key: 'role', label: 'Fonction', value: 'DIRECTEUR DE CRÉATION' },
            { key: 'event', label: 'Événement', value: 'SALON DU NUMÉRIQUE · FDF 2026' },
        ],
        build: ({ c, a }) => `
            <rect width="90" height="130" fill="${C.black}"/>
            <rect x="30" y="8" width="30" height="4" rx="2" fill="${C.grey}"/>
            ${blob({ cx: 88, cy: 128, rad: 26 })}
            ${logoAt(a, { x: 17, y: 24, w: 56 })}
            ${rule({ x: 20, y: 58, w: 50, h: 0.6, fill: C.light, op: 0.3 })}
            ${textFit(c.person, { x: 45, y: 76, fs: 8.4, ff: F.head, w: 700, fill: C.white, anchor: 'middle', up: true, ls: -0.1, lh: 1, maxWidth: 76 })}
            ${textFit(c.role, { x: 45, y: 84, fs: 3.6, ff: F.body, w: 600, fill: C.yellow, anchor: 'middle', ls: 0.6, up: true, lh: 1, maxWidth: 76 })}
            ${sticker({ x: 12, y: 100, w: 66, h: 10, label: c.event, fs: 3.4, rot: -2 })}
            ${text('impakt-studio', { x: 45, y: 124, fs: 3, ff: F.body, w: 600, fill: C.light, op: 0.5, anchor: 'middle', ls: 1, up: true, lh: 1 })}
        `,
    },

    /* =================================================================
     | POST INSTAGRAM 1:1 — fond sombre
     ================================================================= */
    {
        id: 'post-instagram',
        name: 'Post Instagram 1:1',
        family: 'Réseaux sociaux',
        group: 'digital', tone: 'sombre',
        unit: 'px', w: 1080, h: 1080, margin: 72,
        dims: '1080 × 1080 px',
        note: 'Garder les textes à plus de 72 px des bords (recadrage du fil).',
        fields: [
            { key: 'kicker', label: 'Étiquette', value: 'CONSEIL N°01' },
            { key: 'l1', label: 'Titre — ligne 1', value: 'UN LOGO' },
            { key: 'l2', label: 'Titre — ligne 2 (contour)', value: 'N’EST PAS' },
            { key: 'l3', label: 'Titre — ligne 3 (jaune)', value: 'UNE MARQUE.' },
            { key: 'accent', label: 'Accent manuscrit', value: 'on t’explique →' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="1080" height="1080" fill="${C.black}"/>
            ${blob({ cx: 1040, cy: 60, rad: 170 })}
            ${blob({ cx: 60, cy: 1020, rad: 120, fill: C.grey })}
            ${sticker({ x: 72, y: 80, w: 250, h: 54, label: c.kicker, fs: 25 })}
            ${headline(
                [{ t: c.l1 }, { t: c.l2, mode: 'outline' }, { t: c.l3, mode: 'accent' }],
                { x: 72, y: 480, fs: 122, lh: 1.02, ls: -3, maxWidth: 936 },
            )}
            ${text(c.accent, { x: 78, y: 790, fs: 62, ff: F.hand, w: 700, fill: C.yellow, rot: -3, lh: 1 })}
            ${rule({ x: 72, y: 860, w: 936, h: 3 })}
            ${logoAt(a, { x: 72, y: 900, w: 260 })}
            ${textFit(ag.site, { x: 1008, y: 970, fs: 30, ff: F.body, w: 600, fill: C.light, anchor: 'end', ls: 2, up: true, lh: 1, maxWidth: 520 })}
        `,
    },

    /* =================================================================
     | POST INSTAGRAM 1:1 — fond blanc
     ================================================================= */
    {
        id: 'post-instagram-clair',
        name: 'Post Instagram 1:1 — fond blanc',
        family: 'Réseaux sociaux',
        group: 'digital', tone: 'clair',
        unit: 'px', w: 1080, h: 1080, margin: 72,
        dims: '1080 × 1080 px',
        note: 'Version claire : idéale en alternance avec les posts sombres pour rythmer le fil.',
        fields: [
            { key: 'kicker', label: 'Étiquette', value: 'CONSEIL N°02' },
            { key: 'l1', label: 'Titre — ligne 1', value: 'VOTRE SITE' },
            { key: 'l2', label: 'Titre — ligne 2 (surlignée)', value: 'DOIT VENDRE' },
            { key: 'l3', label: 'Titre — ligne 3', value: 'PAS JUSTE PLAIRE.' },
            { key: 'accent', label: 'Accent manuscrit', value: 'on t’explique →' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="1080" height="1080" fill="${C.white}"/>
            ${blob({ cx: 1050, cy: 50, rad: 165 })}
            ${blob({ cx: 40, cy: 1040, rad: 130, fill: '#F2F2F2' })}
            ${sticker({ x: 72, y: 80, w: 250, h: 54, label: c.kicker, fs: 25, bg: C.black, fg: C.yellow })}
            ${headline(
                [{ t: c.l1 }, { t: c.l2, mode: 'marker' }, { t: c.l3 }],
                { x: 72, y: 440, fs: 104, lh: 1.28, base: C.black, maxWidth: 900 },
            )}
            ${text(c.accent, { x: 78, y: 800, fs: 62, ff: F.hand, w: 700, fill: C.black, rot: -3, lh: 1 })}
            ${rule({ x: 72, y: 862, w: 936, h: 3, fill: C.black })}
            ${logoAt(a, { x: 72, y: 900, w: 260, tone: 'light' })}
            ${textFit(ag.site, { x: 1008, y: 970, fs: 30, ff: F.body, w: 600, fill: C.black, anchor: 'end', ls: 2, up: true, lh: 1, maxWidth: 520 })}
        `,
    },

    /* =================================================================
     | POST PORTRAIT 4:5 — citation, fond blanc
     ================================================================= */
    {
        id: 'post-citation-clair',
        name: 'Post citation 4:5 — fond blanc',
        family: 'Réseaux sociaux',
        group: 'digital', tone: 'clair',
        unit: 'px', w: 1080, h: 1350, margin: 80,
        dims: '1080 × 1350 px (4:5)',
        note: 'Le format portrait occupe le maximum d’écran dans le fil Instagram.',
        fields: [
            { key: 'quote', label: 'Citation', value: 'Une marque forte,\nc’est une promesse\nqu’on tient.' },
            { key: 'author', label: 'Auteur', value: 'JIE’N ZAMON' },
            { key: 'role', label: 'Fonction', value: 'Directeur de création · IMPAKT STUDIO' },
        ],
        build: ({ c, a, ag }) => {
            const lines = String(c.quote).split('\n');
            return `
                <rect width="1080" height="1350" fill="${C.white}"/>
                ${blob({ cx: 1055, cy: 1330, rad: 190 })}
                <!-- Guillemet en filigrane, posé derrière le texte -->
                ${text('“', { x: 700, y: 620, fs: 460, ff: F.head, w: 700, fill: C.yellow, op: 0.3, lh: 1 })}
                ${logoAt(a, { x: 80, y: 84, w: 230, tone: 'light' })}
                ${lines.map((l, i) => textFit(l, {
                    x: 80, y: 460 + i * 118, fs: 84, ff: F.head, w: 700, fill: C.black,
                    up: true, ls: -2, lh: 1, maxWidth: 920,
                })).join('')}
                ${rule({ x: 80, y: 920, w: 140, h: 6, fill: C.black })}
                ${textFit(c.author, { x: 80, y: 1000, fs: 44, ff: F.head, w: 700, fill: C.black, up: true, ls: 1, lh: 1, maxWidth: 900 })}
                ${textFit(c.role, { x: 80, y: 1046, fs: 28, ff: F.body, w: 400, fill: C.black, op: 0.65, lh: 1, maxWidth: 900 })}
                ${sticker({ x: 80, y: 1150, w: 300, h: 70, label: 'PARLONS-EN', fs: 28, bg: C.black, fg: C.yellow })}
                ${textFit(`${ag.phone}  ·  ${ag.site}`, { x: 1000, y: 1200, fs: 26, ff: F.body, w: 600, fill: C.black, anchor: 'end', lh: 1, maxWidth: 560 })}
            `;
        },
    },

    /* =================================================================
     | STORY / REEL 9:16 — fond sombre
     ================================================================= */
    {
        id: 'story-instagram',
        name: 'Story / Reel 9:16',
        family: 'Réseaux sociaux',
        group: 'digital', tone: 'sombre',
        unit: 'px', w: 1080, h: 1920, margin: 150,
        dims: '1080 × 1920 px',
        note: 'Zones sûres : 250 px en haut, 350 px en bas (interface Instagram).',
        fields: [
            { key: 'kicker', label: 'Étiquette', value: 'NOUVEAU' },
            { key: 'l1', label: 'Titre — ligne 1', value: 'TON SITE' },
            { key: 'l2', label: 'Titre — ligne 2 (jaune)', value: 'EN 3' },
            { key: 'l3', label: 'Titre — ligne 3', value: 'SEMAINES.' },
            { key: 'cta', label: 'Appel à l’action', value: 'SWIPE UP POUR TON DEVIS' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="1080" height="1920" fill="${C.black}"/>
            ${blob({ cx: 1060, cy: 300, rad: 260 })}
            ${blob({ cx: 20, cy: 1500, rad: 200, fill: C.grey })}
            ${logoAt(a, { x: 90, y: 250, w: 300 })}
            ${sticker({ x: 90, y: 470, w: 230, h: 62, label: c.kicker, fs: 28 })}
            ${headline(
                [{ t: c.l1 }, { t: c.l2, mode: 'accent' }, { t: c.l3, mode: 'outline' }],
                { x: 90, y: 760, fs: 132, lh: 1.02, ls: -3, maxWidth: 900 },
            )}
            ${rule({ x: 90, y: 1130, w: 200, h: 6 })}
            ${servicesRow(ag.services, { x: 90, y: 1200, fs: 30, fill: C.light, ls: 2, maxWidth: 900 })}
            ${text(`${ag.phone}\n${ag.email}`, { x: 90, y: 1300, fs: 34, lh: 1.45, ff: F.body, w: 400, fill: C.light, op: 0.85 })}
            ${sticker({ x: 90, y: 1480, w: 620, h: 90, label: c.cta, fs: 34, rot: -2 })}
            ${textFit(ag.site, { x: 540, y: 1620, fs: 32, ff: F.body, w: 600, fill: C.light, anchor: 'middle', ls: 3, up: true, lh: 1, maxWidth: 900 })}
        `,
    },

    /* =================================================================
     | STORY / REEL 9:16 — fond blanc
     ================================================================= */
    {
        id: 'story-instagram-clair',
        name: 'Story / Reel 9:16 — fond blanc',
        family: 'Réseaux sociaux',
        group: 'digital', tone: 'clair',
        unit: 'px', w: 1080, h: 1920, margin: 150,
        dims: '1080 × 1920 px',
        note: 'Story claire : les stickers et sondages Instagram y ressortent mieux.',
        fields: [
            { key: 'kicker', label: 'Étiquette', value: 'OFFRE DU MOIS' },
            { key: 'l1', label: 'Titre — ligne 1', value: 'AUDIT DE' },
            { key: 'l2', label: 'Titre — ligne 2 (surlignée)', value: 'VOTRE MARQUE' },
            { key: 'l3', label: 'Titre — ligne 3', value: 'OFFERT.' },
            { key: 'b1', label: 'Point 1', value: 'Diagnostic complet' },
            { key: 'b2', label: 'Point 2', value: 'Plan d’action écrit' },
            { key: 'b3', label: 'Point 3', value: 'Sans engagement' },
            { key: 'cta', label: 'Appel à l’action', value: 'ENVOYEZ-NOUS UN MESSAGE' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="1080" height="1920" fill="${C.white}"/>
            ${blob({ cx: 1070, cy: 240, rad: 250 })}
            ${blob({ cx: 10, cy: 1560, rad: 190, fill: '#F2F2F2' })}
            ${logoAt(a, { x: 90, y: 250, w: 300, tone: 'light' })}
            ${sticker({ x: 90, y: 470, w: 300, h: 62, label: c.kicker, fs: 26, bg: C.black, fg: C.yellow })}
            ${headline(
                [{ t: c.l1 }, { t: c.l2, mode: 'marker' }, { t: c.l3 }],
                { x: 90, y: 700, fs: 112, lh: 1.3, base: C.black, maxWidth: 890 },
            )}
            ${[c.b1, c.b2, c.b3].map((b, i) => bullet(b, { x: 90, y: 1130 + i * 90, fs: 44, maxWidth: 850 })).join('')}
            ${rule({ x: 90, y: 1400, w: 200, h: 6, fill: C.black })}
            ${text('réponse en 48 h', { x: 92, y: 1470, fs: 66, ff: F.hand, w: 700, fill: C.black, rot: -2, lh: 1 })}
            ${sticker({ x: 90, y: 1540, w: 660, h: 90, label: c.cta, fs: 30, bg: C.black, fg: C.yellow, rot: -2 })}
            ${textFit(`${ag.phone}  ·  ${ag.site}`, { x: 540, y: 1700, fs: 32, ff: F.body, w: 600, fill: C.black, anchor: 'middle', ls: 2, up: true, lh: 1, maxWidth: 900 })}
        `,
    },

    /* =================================================================
     | BANNIÈRE LINKEDIN
     ================================================================= */
    {
        id: 'banniere-linkedin',
        name: 'Bannière LinkedIn',
        family: 'Réseaux sociaux',
        group: 'digital', tone: 'sombre',
        unit: 'px', w: 1584, h: 396, margin: 40,
        dims: '1584 × 396 px',
        note: 'Le logo de page LinkedIn recouvre le coin bas-gauche : rien d’essentiel sous x < 380 px.',
        fields: [
            { key: 'l1', label: 'Accroche', value: 'ON NE FAIT PAS DU BRUIT.' },
            { key: 'l2', label: 'Accroche (jaune)', value: 'ON FAIT DE L’IMPAKT.' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="1584" height="396" fill="${C.black}"/>
            ${blob({ cx: 1560, cy: 20, rad: 210 })}
            ${blob({ cx: 200, cy: 396, rad: 130, fill: C.grey })}
            ${logoAt(a, { x: 460, y: 60, w: 250 })}
            ${textFit(c.l1, { x: 460, y: 250, fs: 52, ff: F.head, w: 700, fill: C.white, up: true, ls: -0.5, lh: 1, maxWidth: 800 })}
            ${textFit(c.l2, { x: 460, y: 306, fs: 52, ff: F.head, w: 700, fill: C.yellow, up: true, ls: -0.5, lh: 1, maxWidth: 800 })}
            ${rule({ x: 460, y: 336, w: 120, h: 4 })}
            ${textFit(`${ag.site}  ·  ${ag.phone}`, { x: 1544, y: 356, fs: 26, ff: F.body, w: 600, fill: C.light, anchor: 'end', ls: 1.5, up: true, lh: 1, maxWidth: 620 })}
            ${servicesRow(ag.services, { x: 1544, y: 60, fs: 24, fill: C.black, ls: 2, anchor: 'end', maxWidth: 380 })}
        `,
    },

    /* =================================================================
     | BANNIÈRE LINKEDIN — fond blanc
     ================================================================= */
    {
        id: 'banniere-linkedin-claire',
        name: 'Bannière LinkedIn — fond blanc',
        family: 'Réseaux sociaux',
        group: 'digital', tone: 'clair',
        unit: 'px', w: 1584, h: 396, margin: 40,
        dims: '1584 × 396 px',
        note: 'Version claire, plus institutionnelle sur un profil LinkedIn.',
        fields: [
            { key: 'l1', label: 'Accroche', value: 'BRANDING · VIDÉO · WEB' },
            { key: 'l2', label: 'Accroche (surlignée)', value: 'EN MARTINIQUE' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="1584" height="396" fill="${C.white}"/>
            ${blob({ cx: 1570, cy: 10, rad: 200 })}
            ${blob({ cx: 180, cy: 396, rad: 120, fill: '#F2F2F2' })}
            ${logoAt(a, { x: 460, y: 56, w: 250, tone: 'light' })}
            ${textFit(c.l1, { x: 460, y: 250, fs: 50, ff: F.head, w: 700, fill: C.black, up: true, ls: -0.5, lh: 1, maxWidth: 780 })}
            ${marker(c.l2, { x: 460, y: 320, fs: 50, ff: F.head, w: 700, ls: -0.5, up: true, maxWidth: 780 })}
            ${textFit(`${ag.site}  ·  ${ag.phone}`, { x: 1544, y: 356, fs: 26, ff: F.body, w: 600, fill: C.black, anchor: 'end', ls: 1.5, up: true, lh: 1, maxWidth: 600 })}
        `,
    },

    /* =================================================================
     | SIGNATURE E-MAIL
     ================================================================= */
    {
        id: 'signature-email',
        name: 'Signature e-mail',
        family: 'Digital',
        group: 'digital', tone: 'sombre',
        unit: 'px', w: 600, h: 180, margin: 16,
        dims: '600 × 180 px',
        note: 'À insérer en image dans la signature. Exporter en ×2 pour les écrans Retina.',
        fields: [
            { key: 'person', label: 'Nom', value: 'JIE’N ZAMON' },
            { key: 'role', label: 'Fonction', value: 'Directeur de création' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="600" height="180" rx="14" fill="${C.black}"/>
            ${blob({ cx: 592, cy: 8, rad: 62 })}
            ${logoAt(a, { x: 24, y: 56, w: 160 })}
            ${rule({ x: 200, y: 40, w: 2, h: 100, fill: C.yellow })}
            ${textFit(c.person, { x: 226, y: 66, fs: 26, ff: F.head, w: 700, fill: C.white, up: true, ls: -0.2, lh: 1, maxWidth: 350 })}
            ${textFit(c.role, { x: 226, y: 88, fs: 15, ff: F.body, w: 600, fill: C.yellow, lh: 1, maxWidth: 350 })}
            ${textFit(`${ag.phone}  ·  ${ag.email}`, { x: 226, y: 116, fs: 14, ff: F.body, w: 400, fill: C.light, op: 0.85, lh: 1, maxWidth: 350 })}
            ${textFit(ag.site, { x: 226, y: 138, fs: 14, ff: F.body, w: 600, fill: C.light, op: 0.6, lh: 1, maxWidth: 350 })}
        `,
    },

    /* =================================================================
     | SIGNATURE E-MAIL — fond blanc
     ================================================================= */
    {
        id: 'signature-email-claire',
        name: 'Signature e-mail — fond blanc',
        family: 'Digital',
        group: 'digital', tone: 'clair',
        unit: 'px', w: 600, h: 180, margin: 16,
        dims: '600 × 180 px',
        note: 'Version claire : se fond dans le corps blanc des messageries.',
        fields: [
            { key: 'person', label: 'Nom', value: 'JIE’N ZAMON' },
            { key: 'role', label: 'Fonction', value: 'Directeur de création' },
        ],
        build: ({ c, a, ag }) => `
            <rect width="600" height="180" rx="14" fill="${C.white}"/>
            <rect x="0" y="0" width="600" height="180" rx="14" fill="none" stroke="#E6E6E6" stroke-width="2"/>
            ${blob({ cx: 596, cy: 4, rad: 52 })}
            ${logoAt(a, { x: 24, y: 56, w: 160, tone: 'light' })}
            ${rule({ x: 200, y: 40, w: 2, h: 100, fill: C.yellow })}
            ${textFit(c.person, { x: 226, y: 66, fs: 26, ff: F.head, w: 700, fill: C.black, up: true, ls: -0.2, lh: 1, maxWidth: 340 })}
            ${textFit(c.role, { x: 226, y: 88, fs: 15, ff: F.body, w: 600, fill: C.black, op: 0.7, lh: 1, maxWidth: 340 })}
            ${textFit(`${ag.phone}  ·  ${ag.email}`, { x: 226, y: 116, fs: 14, ff: F.body, w: 400, fill: C.black, op: 0.8, lh: 1, maxWidth: 340 })}
            ${textFit(ag.site, { x: 226, y: 138, fs: 14, ff: F.body, w: 600, fill: C.black, op: 0.55, lh: 1, maxWidth: 340 })}
        `,
    },

    /* =================================================================
     | PLANCHE DE CHARTE GRAPHIQUE (A3 paysage)
     ================================================================= */
    {
        id: 'charte-planche',
        name: 'Planche de charte A3',
        family: 'Charte',
        group: 'charte', tone: 'sombre',
        unit: 'mm', w: 420, h: 297, dpi: 300, margin: 22,
        dims: '420 × 297 mm — 300 DPI',
        note: 'Récapitulatif de l’identité : à transmettre aux imprimeurs et partenaires.',
        fields: [
            { key: 'title', label: 'Titre', value: 'CHARTE GRAPHIQUE' },
            { key: 'version', label: 'Version', value: 'V1 · 2026' },
        ],
        build: ({ c, a, brand, ag }) => {
            const prim = brand.colors.primary;
            const sec = brand.colors.secondary;

            const swatches = prim
                .map((col, i) => {
                    const x = 22 + i * 66;
                    return card({ x, y: 88, w: 58, h: 52, rx: 4, fill: col.hex, stroke: 'rgba(255,255,255,.18)', sw: 0.3 })
                        + textFit(col.name, { x, y: 150, fs: 4.4, ff: F.head, w: 700, fill: C.white, up: true, ls: 0.2, lh: 1, maxWidth: 58 })
                        + text(col.hex, { x, y: 157, fs: 4.6, ff: F.body, w: 600, fill: C.yellow, lh: 1 })
                        + text(`RVB ${col.rgb}`, { x, y: 163, fs: 3.2, ff: F.body, w: 400, fill: C.light, op: 0.7, lh: 1 })
                        + text(`CMJN ${col.cmyk}`, { x, y: 168, fs: 3.2, ff: F.body, w: 400, fill: C.light, op: 0.7, lh: 1 });
                })
                .join('');

            const chips = sec
                .map((col, i) => {
                    const x = 22 + i * 48;
                    return card({ x, y: 184, w: 42, h: 20, rx: 3, fill: col.hex, stroke: 'rgba(255,255,255,.18)', sw: 0.3 })
                        + textFit(col.name, { x, y: 210, fs: 3.1, ff: F.head, w: 700, fill: C.white, up: true, ls: 0.15, lh: 1, maxWidth: 44 })
                        + text(col.hex, { x, y: 215, fs: 3.1, ff: F.body, w: 400, fill: C.light, op: 0.7, lh: 1 });
                })
                .join('');

            const typo = brand.fonts
                .map((f, i) => {
                    const y = 96 + i * 34;
                    return rule({ x: 232, y: y - 12, w: 166, h: 0.3, fill: C.light, op: 0.2 })
                        + textFit(f.specimen, { x: 232, y, fs: 12, ff: f.family, w: 700, fill: C.white, lh: 1, maxWidth: 166 })
                        + text(`${f.family} — ${f.weights}`, { x: 232, y: y + 8, fs: 3.8, ff: F.head, w: 700, fill: C.yellow, up: true, ls: 0.5, lh: 1 })
                        + text(wrap(f.usage, 62), { x: 232, y: y + 14, fs: 3.1, lh: 1.3, ff: F.body, w: 400, fill: C.light, op: 0.7 });
                })
                .join('');

            const doList = brand.logo.do.map((l) => `+  ${l}`).join('\n');
            const dontList = brand.logo.dont.map((l) => `×  ${l}`).join('\n');

            return `
                <rect width="420" height="297" fill="${C.black}"/>
                ${blob({ cx: 418, cy: 2, rad: 44 })}

                ${logotype({ x: 22, y: 44, size: 20, fg: C.white, accent: C.yellow, sub: ag.claim, subColor: C.light })}
                ${sticker({ x: 300, y: 26, w: 98, h: 13, label: c.title, fs: 5.6 })}
                ${text(c.version, { x: 398, y: 50, fs: 3.6, ff: F.body, w: 600, fill: C.light, op: 0.6, anchor: 'end', ls: 1, up: true, lh: 1 })}
                ${rule({ x: 22, y: 62, w: 376, h: 0.8 })}

                ${text('01 — COULEURS', { x: 22, y: 78, fs: 6, ff: F.head, w: 700, fill: C.white, up: true, ls: 0.6, lh: 1 })}
                ${swatches}
                ${text('SECONDAIRES', { x: 22, y: 179, fs: 3.6, ff: F.head, w: 700, fill: C.yellow, up: true, ls: 0.8, lh: 1 })}
                ${chips}

                ${text('02 — TYPOGRAPHIE', { x: 232, y: 78, fs: 6, ff: F.head, w: 700, fill: C.white, up: true, ls: 0.6, lh: 1 })}
                ${typo}

                ${rule({ x: 22, y: 228, w: 376, h: 0.4, fill: C.light, op: 0.25 })}
                ${text('03 — LOGO', { x: 22, y: 240, fs: 6, ff: F.head, w: 700, fill: C.white, up: true, ls: 0.6, lh: 1 })}
                ${logoAt(a, { x: 26, y: 250, w: 62, tone: 'light', chip: true, pad: 3, rx: 3 })}
                ${logoAt(a, { x: 104, y: 250, w: 62 })}
                ${text('Sur fond clair', { x: 26, y: 288, fs: 2.9, ff: F.body, w: 400, fill: C.light, op: 0.6, lh: 1 })}
                ${text('Sur fond sombre', { x: 104, y: 288, fs: 2.9, ff: F.body, w: 400, fill: C.light, op: 0.6, lh: 1 })}
                ${text(doList, { x: 186, y: 248, fs: 3.2, lh: 1.5, ff: F.body, w: 400, fill: C.yellow })}
                ${text(dontList, { x: 300, y: 248, fs: 3.2, lh: 1.5, ff: F.body, w: 400, fill: C.light, op: 0.6 })}
                ${text(brand.logo.clearspace, { x: 22, y: 293, fs: 2.9, ff: F.body, w: 400, fill: C.light, op: 0.45, lh: 1 })}
            `;
        },
    },

    /* =================================================================
     | PLANCHE DE CHARTE — fond blanc
     ================================================================= */
    {
        id: 'charte-planche-claire',
        name: 'Planche de charte A3 — fond blanc',
        family: 'Charte',
        group: 'charte', tone: 'clair',
        unit: 'mm', w: 420, h: 297, dpi: 300, margin: 22,
        dims: '420 × 297 mm — 300 DPI',
        note: 'Version imprimable de la charte : lisible en noir et blanc, économe en encre.',
        fields: [
            { key: 'title', label: 'Titre', value: 'CHARTE GRAPHIQUE' },
            { key: 'version', label: 'Version', value: 'V1 · 2026' },
        ],
        build: ({ c, a, brand, ag }) => {
            const prim = brand.colors.primary;
            const sec = brand.colors.secondary;

            const swatches = prim
                .map((col, i) => {
                    const x = 22 + i * 66;
                    return card({ x, y: 88, w: 58, h: 52, rx: 4, fill: col.hex, stroke: 'rgba(0,0,0,.15)', sw: 0.3 })
                        + textFit(col.name, { x, y: 150, fs: 4.4, ff: F.head, w: 700, fill: C.black, up: true, ls: 0.2, lh: 1, maxWidth: 58 })
                        + text(col.hex, { x, y: 157, fs: 4.6, ff: F.body, w: 600, fill: C.black, lh: 1 })
                        + text(`RVB ${col.rgb}`, { x, y: 163, fs: 3.2, ff: F.body, w: 400, fill: C.black, op: 0.6, lh: 1 })
                        + text(`CMJN ${col.cmyk}`, { x, y: 168, fs: 3.2, ff: F.body, w: 400, fill: C.black, op: 0.6, lh: 1 });
                })
                .join('');

            const chips = sec
                .map((col, i) => {
                    const x = 22 + i * 48;
                    return card({ x, y: 184, w: 42, h: 20, rx: 3, fill: col.hex, stroke: 'rgba(0,0,0,.15)', sw: 0.3 })
                        + textFit(col.name, { x, y: 210, fs: 3.1, ff: F.head, w: 700, fill: C.black, up: true, ls: 0.15, lh: 1, maxWidth: 44 })
                        + text(col.hex, { x, y: 215, fs: 3.1, ff: F.body, w: 400, fill: C.black, op: 0.6, lh: 1 });
                })
                .join('');

            const typo = brand.fonts
                .map((f, i) => {
                    const y = 96 + i * 34;
                    return rule({ x: 232, y: y - 12, w: 166, h: 0.3, fill: C.black, op: 0.15 })
                        + textFit(f.specimen, { x: 232, y, fs: 12, ff: f.family, w: 700, fill: C.black, lh: 1, maxWidth: 166 })
                        + text(`${f.family} — ${f.weights}`, { x: 232, y: y + 8, fs: 3.8, ff: F.head, w: 700, fill: C.black, up: true, ls: 0.5, lh: 1 })
                        + text(wrap(f.usage, 62), { x: 232, y: y + 14, fs: 3.1, lh: 1.3, ff: F.body, w: 400, fill: C.black, op: 0.6 });
                })
                .join('');

            return `
                <rect width="420" height="297" fill="${C.white}"/>
                ${blob({ cx: 418, cy: 2, rad: 40 })}

                ${logoAt(a, { x: 22, y: 24, w: 120, tone: 'light' })}
                ${sticker({ x: 300, y: 26, w: 98, h: 13, label: c.title, fs: 5.6, bg: C.black, fg: C.yellow })}
                ${text(c.version, { x: 398, y: 50, fs: 3.6, ff: F.body, w: 600, fill: C.black, op: 0.6, anchor: 'end', ls: 1, up: true, lh: 1 })}
                ${rule({ x: 22, y: 62, w: 376, h: 0.8, fill: C.black })}

                ${text('01 — COULEURS', { x: 22, y: 78, fs: 6, ff: F.head, w: 700, fill: C.black, up: true, ls: 0.6, lh: 1 })}
                ${swatches}
                ${text('SECONDAIRES', { x: 22, y: 179, fs: 3.6, ff: F.head, w: 700, fill: C.black, up: true, ls: 0.8, lh: 1 })}
                ${chips}

                ${text('02 — TYPOGRAPHIE', { x: 232, y: 78, fs: 6, ff: F.head, w: 700, fill: C.black, up: true, ls: 0.6, lh: 1 })}
                ${typo}

                ${rule({ x: 22, y: 228, w: 376, h: 0.4, fill: C.black, op: 0.2 })}
                ${text('03 — LOGO', { x: 22, y: 240, fs: 6, ff: F.head, w: 700, fill: C.black, up: true, ls: 0.6, lh: 1 })}
                ${logoAt(a, { x: 26, y: 250, w: 62, tone: 'light' })}
                ${card({ x: 98, y: 244, w: 74, h: 40, rx: 3, fill: C.black })}
                ${logoAt(a, { x: 104, y: 250, w: 62 })}
                ${text('Sur fond clair', { x: 26, y: 290, fs: 2.9, ff: F.body, w: 400, fill: C.black, op: 0.6, lh: 1 })}
                ${text('Sur fond sombre', { x: 104, y: 290, fs: 2.9, ff: F.body, w: 400, fill: C.black, op: 0.6, lh: 1 })}
                ${text(brand.logo.do.map((l) => `+  ${l}`).join('\n'), { x: 186, y: 248, fs: 3.2, lh: 1.5, ff: F.body, w: 400, fill: C.black })}
                ${text(brand.logo.dont.map((l) => `×  ${l}`).join('\n'), { x: 300, y: 248, fs: 3.2, lh: 1.5, ff: F.body, w: 400, fill: C.black, op: 0.6 })}
                ${text(brand.logo.clearspace, { x: 22, y: 293, fs: 2.9, ff: F.body, w: 400, fill: C.black, op: 0.45, lh: 1 })}
            `;
        },
    },
];

/** Accès direct par identifiant. */
export const byId = (id) => TEMPLATES.find((t) => t.id === id);

/** Contenus par défaut d'un gabarit. */
export const defaults = (tpl) =>
    Object.fromEntries(tpl.fields.map((f) => [f.key, f.value]));
