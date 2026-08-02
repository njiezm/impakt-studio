/*
 |----------------------------------------------------------------------
 | Primitives SVG de la charte IMPAKT STUDIO
 |----------------------------------------------------------------------
 | Briques réutilisables par tous les supports du kit : logotype, étiquette
 | autocollante, blocs de texte, cartouches de contact, repères d'impression.
 | Tout est généré en chaînes SVG afin d'être à la fois affichable dans le DOM
 | (aperçu) et rasterisable en PNG haute définition (export).
 */

export const C = {
    yellow: '#FFCF1C',
    black: '#0A0A0A',
    white: '#FFFFFF',
    grey: '#1A1A1A',
    light: '#F0F0F0',
    deep: '#E0AF00',
};

export const F = {
    logo: 'Fredoka',
    head: 'Space Grotesk',
    body: 'Inter',
    hand: 'Caveat',
};

/** Arrondi court : allège fortement le poids des SVG générés. */
export const r = (n) => Math.round(n * 1000) / 1000;

/** Échappement XML (les contenus sont éditables par l'utilisateur). */
export const esc = (s) =>
    String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

const attr = (o) =>
    Object.entries(o)
        .filter(([, v]) => v !== undefined && v !== null && v !== '' && v !== false)
        .map(([k, v]) => `${k}="${String(v).replace(/"/g, '&quot;')}"`)
        .join(' ');

/* ------------------------------------------------------------ métrologie */

let measureCtx = null;
const mctx = () => (measureCtx ||= document.createElement('canvas').getContext('2d'));

/**
 * Largeur réelle d'un texte, mesurée via canvas avec la police de la charte.
 * Indispensable pour garantir qu'aucun texte ne déborde d'un support, y compris
 * après édition par l'utilisateur.
 */
export function measureText(str, { fs = 16, ff = F.head, w = 700, ls = 0 } = {}) {
    const ctx = mctx();
    ctx.font = `${w} 100px "${ff}", sans-serif`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    const unit = ctx.measureText(String(str)).width / 100;
    return unit * fs + ls * Math.max(0, String(str).length - 1);
}

/** Plus grand corps de police tel que le texte tienne dans `maxWidth`. */
export function fitFs(str, o = {}) {
    const { maxWidth, min = 0.5 } = o;
    let fs = o.fs ?? 16;
    if (!maxWidth) return fs;
    let guard = 200;
    while (fs > min && guard-- > 0 && measureText(str, { ...o, fs }) > maxWidth) {
        fs *= 0.97;
    }
    return fs;
}

/**
 * Bloc de texte multi-lignes (les sauts de ligne sont explicites : \n).
 * @param {string} str  contenu
 * @param {object} o    x, y (ligne de base de la 1re ligne), fs, lh, ff, w (graisse),
 *                      fill, stroke, sw, anchor, ls (interlettrage), rot, op, up (majuscules)
 */
export function text(str, o = {}) {
    const {
        x = 0, y = 0, fs = 16, lh = 1.1, ff = F.head, w = 700,
        fill = C.white, stroke, sw, anchor = 'start', ls, rot, op, up = false,
    } = o;

    const lines = String(str).split('\n');
    const tspans = lines
        .map((l, i) => `<tspan x="${r(x)}" y="${r(y + i * fs * lh)}">${esc(up ? l.toLocaleUpperCase('fr') : l)}</tspan>`)
        .join('');

    return `<text ${attr({
        'font-family': ff,
        'font-size': r(fs),
        'font-weight': w,
        fill: fill || 'none',
        stroke,
        'stroke-width': sw,
        'text-anchor': anchor,
        'letter-spacing': ls !== undefined ? r(ls) : undefined,
        opacity: op,
        transform: rot ? `rotate(${rot} ${r(x)} ${r(y)})` : undefined,
        'xml:space': 'preserve',
    })}>${tspans}</text>`;
}

/** Texte contraint en largeur : le corps se réduit tout seul si nécessaire. */
export function textFit(str, o = {}) {
    const raw = o.up ? String(str).toLocaleUpperCase('fr') : String(str);
    return text(str, { ...o, fs: fitFs(raw, o) });
}

/**
 * Texte surligné au feutre jaune — le motif de marque le plus lisible sur fond
 * clair. Le bloc jaune est calibré sur la largeur réelle du texte.
 */
export function marker(str, o = {}) {
    const { x = 0, y = 0, fs = 30, ff = F.head, w = 700, ls = 0, fill = C.black, bg = C.yellow, up = true, pad = fs * 0.16, rot = 0, anchor = 'start' } = o;
    const raw = up ? String(str).toLocaleUpperCase('fr') : String(str);
    const size = fitFs(raw, { ...o, fs });
    const width = measureText(raw, { fs: size, ff, w, ls });
    const left = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;

    const body = `<rect ${attr({
        x: r(left - pad), y: r(y - size * 0.79), width: r(width + pad * 2), height: r(size * 1.02),
        rx: r(size * 0.08), fill: bg,
    })}/>` + text(str, { ...o, fs: size, fill, anchor, up, lh: 1 });

    return rot ? `<g transform="rotate(${rot} ${r(x)} ${r(y)})">${body}</g>` : body;
}

/**
 * Titre à lignes stylées : chaque ligne porte son propre remplissage.
 * `maxWidth` garantit que même un texte rallongé reste dans le cadre.
 * @param {Array<{t:string, mode?:'fill'|'outline'|'accent'|'marker'}>} lines
 */
export function headline(lines, o = {}) {
    const { x = 0, y = 0, fs = 30, lh = 1.02, ff = F.head, w = 700, base = C.white, accent = C.yellow, ls = 0, anchor = 'start', maxWidth } = o;

    return lines
        .map((l, i) => {
            const yy = y + i * fs * lh;
            const mode = l.mode || 'fill';
            const common = { x, y: yy, fs, ff, w, ls, anchor, up: true, lh: 1, maxWidth };
            if (mode === 'outline') {
                return textFit(l.t, { ...common, fill: 'none', stroke: base, sw: fs * 0.022 });
            }
            if (mode === 'marker') {
                // Sur un aplat jaune, le texte est toujours en noir encre
                return marker(l.t, { ...common, fill: C.black, bg: accent });
            }
            return textFit(l.t, { ...common, fill: mode === 'accent' ? accent : base });
        })
        .join('');
}

/**
 * Étiquette autocollante : le motif signature repris du badge « AGENCE DE » du
 * logo. Le libellé est mesuré puis réduit s'il ne tient pas dans le cartouche.
 */
export function sticker(o = {}) {
    const { x, y, w, h, label, rot = -3, bg = C.yellow, fg = C.black, ff = F.head, ls = h * 0.05 } = o;
    const cx = x + w / 2, cy = y + h / 2;
    const raw = String(label).toLocaleUpperCase('fr');
    const fs = fitFs(raw, { fs: o.fs ?? h * 0.52, ff, w: 700, ls, maxWidth: w - h * 0.5 });

    return `<g transform="rotate(${rot} ${r(cx)} ${r(cy)})">`
        + `<rect ${attr({ x: r(x), y: r(y), width: r(w), height: r(h), rx: r(h * 0.24), fill: bg })}/>`
        + text(label, { x: cx, y: cy + fs * 0.36, fs, ff, w: 700, fill: fg, anchor: 'middle', ls, up: true, lh: 1 })
        + `</g>`;
}

/**
 * Logotype vectoriel « iMPAKT » — dérivé du logo maître, utilisable là où le
 * PNG ne peut pas être posé (fond sombre sans pastille, très petites tailles).
 * Le « i » est reconstruit géométriquement pour garder son point jaune.
 */
export function logotype(o = {}) {
    const { x = 0, y = 0, size = 40, fg = C.white, accent = C.yellow, sub = null, subColor = null, subLs = size * 0.14 } = o;
    const stemW = size * 0.145;

    let out = `<g>`
        + `<rect ${attr({ x: r(x), y: r(y - size * 0.44), width: r(stemW), height: r(size * 0.44), rx: r(stemW / 2), fill: fg })}/>`
        + `<circle ${attr({ cx: r(x + stemW / 2), cy: r(y - size * 0.605), r: r(size * 0.115), fill: accent })}/>`
        + text('MPAKT', { x: x + stemW + size * 0.075, y, fs: size, ff: F.logo, w: 700, fill: fg, ls: size * 0.005, lh: 1 })
        + `</g>`;

    if (sub) {
        out += text(sub, {
            x, y: y + size * 0.34, fs: size * 0.155, ff: F.body, w: 600,
            fill: subColor || fg, ls: subLs, up: true, lh: 1,
        });
    }
    return out;
}

/** Logo maître (PNG) — posé nu sur fond clair, ou sur pastille blanche arrondie. */
export function logoImg(o = {}) {
    const { x, y, w, h = w, src, chip = false, pad = w * 0.07, rx = w * 0.055, chipFill = C.white } = o;
    let out = '';
    if (chip) {
        out += `<rect ${attr({
            x: r(x - pad), y: r(y - pad), width: r(w + pad * 2), height: r(h + pad * 2),
            rx: r(rx), fill: chipFill,
        })}/>`;
    }
    out += `<image ${attr({ x: r(x), y: r(y), width: r(w), height: r(h), href: src, preserveAspectRatio: 'xMidYMid meet' })}/>`;
    return out;
}

/**
 * Pose le logo à partir de sa largeur seule : la hauteur découle du ratio réel
 * du fichier détouré, si bien que l'image remplit exactement la largeur donnée.
 * `tone` décrit le fond : 'light' → logo d'encre noire, 'dark' → logo blanchi.
 */
export function logoAt(assets, o = {}) {
    const ratio = assets.ratio || 2;
    const src = o.tone === 'light' ? assets.logo : assets.logoWhite;
    return logoImg({ ...o, h: o.w / ratio, src });
}

/** Hauteur qu'occupera le logo pour une largeur donnée (utile au calage). */
export const logoH = (assets, w) => w / (assets.ratio || 2);

/** Rectangle arrondi (carte de la charte : rayon généreux). */
export function card(o = {}) {
    const { x, y, w, h, rx = Math.min(w, h) * 0.06, fill = C.grey, stroke, sw } = o;
    return `<rect ${attr({ x: r(x), y: r(y), width: r(w), height: r(h), rx: r(rx), fill, stroke, 'stroke-width': sw })}/>`;
}

/** Filet jaune de séparation. */
export function rule(o = {}) {
    const { x, y, w, h = 1, fill = C.yellow, op } = o;
    return `<rect ${attr({ x: r(x), y: r(y), width: r(w), height: r(h), fill, opacity: op })}/>`;
}

/** Pastille « point jaune » : la ponctuation de marque. */
export function dot(o = {}) {
    const { cx, cy, rad, fill = C.yellow, op } = o;
    return `<circle ${attr({ cx: r(cx), cy: r(cy), r: r(rad), fill, opacity: op })}/>`;
}

/** Disque décoratif partiellement hors-cadre (aplat d'attention). */
export function blob(o = {}) {
    const { cx, cy, rad, fill = C.yellow, op } = o;
    return dot({ cx, cy, rad, fill, op });
}

/**
 * Cartouche de contact réutilisé sur la plupart des supports.
 * Retourne 1 à 4 lignes selon les informations disponibles.
 */
export function contactLines(agency, o = {}) {
    const { x, y, fs, lh = 1.45, fill = C.light, anchor = 'start', ff = F.body, w = 400 } = o;
    const rows = [
        agency.phone,
        agency.email,
        agency.site,
        `${agency.city} · ${agency.region}`,
    ].filter(Boolean);
    return text(rows.join('\n'), { x, y, fs, lh, ff, w, fill, anchor });
}

/** Faux QR code déterministe : réserve visuelle propre en attendant le vrai QR. */
export function qrPlaceholder(o = {}) {
    const { x, y, size, seed = 7, fg = C.black, bg = C.white, cells = 21 } = o;
    const u = size / cells;
    let out = `<rect ${attr({ x: r(x), y: r(y), width: r(size), height: r(size), fill: bg, rx: r(size * 0.04) })}`
        + `/>`;

    // Générateur pseudo-aléatoire stable (mêmes motifs à chaque rendu / export)
    let s = seed * 9301 + 49297;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);

    const isEye = (cx, cy) =>
        (cx < 8 && cy < 8) || (cx > cells - 9 && cy < 8) || (cx < 8 && cy > cells - 9);

    for (let i = 0; i < cells; i++) {
        for (let j = 0; j < cells; j++) {
            if (isEye(i, j)) continue;
            if (rnd() > 0.52) {
                out += `<rect ${attr({ x: r(x + i * u), y: r(y + j * u), width: r(u), height: r(u), fill: fg })}/>`;
            }
        }
    }
    // Les trois yeux de repérage
    for (const [ex, ey] of [[0, 0], [cells - 7, 0], [0, cells - 7]]) {
        out += `<rect ${attr({ x: r(x + ex * u), y: r(y + ey * u), width: r(u * 7), height: r(u * 7), fill: fg, rx: r(u) })}/>`
            + `<rect ${attr({ x: r(x + (ex + 1) * u), y: r(y + (ey + 1) * u), width: r(u * 5), height: r(u * 5), fill: bg, rx: r(u * 0.7) })}/>`
            + `<rect ${attr({ x: r(x + (ex + 2) * u), y: r(y + (ey + 2) * u), width: r(u * 3), height: r(u * 3), fill: fg, rx: r(u * 0.4) })}/>`;
    }
    return out;
}

/** Trait de pliage discret (chevalets, dépliants). */
export function foldLine(o = {}) {
    const { x1, y1, x2, y2, color = 'rgba(255,255,255,.35)', dash = '2 2', sw = 0.3 } = o;
    return `<line ${attr({ x1: r(x1), y1: r(y1), x2: r(x2), y2: r(y2), stroke: color, 'stroke-width': sw, 'stroke-dasharray': dash })}/>`;
}

/**
 * Repères d'aperçu uniquement (marges de sécurité + cotes).
 * Marqués .kit-guide : retirés automatiquement à l'export.
 */
export function guides(w, h, margin, label) {
    const s = Math.min(w, h);
    return `<g class="kit-guide" pointer-events="none">`
        + `<rect ${attr({ x: r(margin), y: r(margin), width: r(w - margin * 2), height: r(h - margin * 2), fill: 'none', stroke: 'rgba(255,0,90,.55)', 'stroke-width': r(s * 0.002), 'stroke-dasharray': `${r(s * 0.012)} ${r(s * 0.008)}` })}/>`
        + text(label, { x: margin, y: margin - s * 0.012, fs: s * 0.022, ff: F.body, w: 600, fill: 'rgba(255,0,90,.75)', lh: 1 })
        + `</g>`;
}

/** Découpe un texte en lignes d'environ `max` caractères (césure sur les espaces). */
export function wrap(str, max) {
    const words = String(str).split(/\s+/);
    const lines = [];
    let cur = '';
    for (const word of words) {
        if (!cur.length) { cur = word; continue; }
        if ((cur + ' ' + word).length <= max) cur += ' ' + word;
        else { lines.push(cur); cur = word; }
    }
    if (cur.length) lines.push(cur);
    return lines.join('\n');
}
