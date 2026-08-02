/*
 |----------------------------------------------------------------------
 | Rendu & export des supports
 |----------------------------------------------------------------------
 | Un seul gabarit sert à la fois l'aperçu (SVG injecté dans le DOM) et
 | l'export (SVG autonome rasterisé en PNG à la résolution d'impression).
 |
 | Contrainte clé : un SVG rasterisé via <img> est isolé du document — ni les
 | polices de la page ni les images distantes ne s'appliquent. On embarque donc
 | les woff2 et le logo en base64 dans le SVG avant l'export. Tout reste local
 | (aucune requête externe), conformément à l'approche RGPD du site.
 */

import { guides as guidesEl } from './primitives.js';

export const KIT = window.__KIT__ || {};

const FONT_FACES = [
    { family: 'Fredoka', weight: 600, file: 'fredoka-latin-600-normal.woff2' },
    { family: 'Fredoka', weight: 700, file: 'fredoka-latin-700-normal.woff2' },
    { family: 'Space Grotesk', weight: 400, file: 'space-grotesk-latin-400-normal.woff2' },
    { family: 'Space Grotesk', weight: 700, file: 'space-grotesk-latin-700-normal.woff2' },
    { family: 'Inter', weight: 400, file: 'inter-latin-400-normal.woff2' },
    { family: 'Inter', weight: 600, file: 'inter-latin-600-normal.woff2' },
    { family: 'Caveat', weight: 700, file: 'caveat-latin-700-normal.woff2' },
];

/* ---------------------------------------------------------------- outils */

const toBase64 = (buffer) => {
    const bytes = new Uint8Array(buffer);
    const chunk = 0x8000;
    let out = '';
    for (let i = 0; i < bytes.length; i += chunk) {
        out += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(out);
};

async function fetchDataUri(url, mime) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Ressource introuvable : ${url}`);
    const buf = await res.arrayBuffer();
    return `data:${mime};base64,${toBase64(buf)}`;
}

const loadImage = (src) =>
    new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('Image illisible'));
        img.src = src;
    });

/* ------------------------------------------------------ polices embarquées */

let fontCssCache = null;

/** Construit un bloc @font-face 100 % autonome (woff2 en base64). */
export async function embeddedFontCss() {
    if (fontCssCache) return fontCssCache;
    const base = (KIT.assets?.fontsBase || '/fonts/kit/').replace(/\/?$/, '/');

    const faces = await Promise.all(
        FONT_FACES.map(async (f) => {
            const uri = await fetchDataUri(base + f.file, 'font/woff2');
            return `@font-face{font-family:'${f.family}';font-style:normal;font-weight:${f.weight};`
                + `src:url(${uri}) format('woff2');}`;
        }),
    );
    fontCssCache = faces.join('');
    return fontCssCache;
}

/* -------------------------------------------------------------- ressources */

/**
 * Détoure les marges transparentes du logo.
 * Le fichier maître est un carré de 500 px dont le dessin n'occupe qu'une bande
 * centrale : sans détourage, le logo apparaît minuscule dans les gabarits.
 * Renvoie aussi le ratio réel, qui sert à caler tous les placements.
 */
export async function trimTransparent(dataUri, padRatio = 0.015) {
    const img = await loadImage(dataUri);
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let x0 = canvas.width, y0 = canvas.height, x1 = -1, y1 = -1;
    for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
            if (data[(y * canvas.width + x) * 4 + 3] > 8) {
                if (x < x0) x0 = x;
                if (x > x1) x1 = x;
                if (y < y0) y0 = y;
                if (y > y1) y1 = y;
            }
        }
    }
    if (x1 < 0) return { src: dataUri, ratio: canvas.width / canvas.height };

    const w = x1 - x0 + 1;
    const h = y1 - y0 + 1;
    const pad = Math.round(Math.max(w, h) * padRatio);

    const out = document.createElement('canvas');
    out.width = w + pad * 2;
    out.height = h + pad * 2;
    out.getContext('2d').drawImage(img, x0, y0, w, h, pad, pad, w, h);

    return { src: out.toDataURL('image/png'), ratio: out.width / out.height };
}

/**
 * Prépare les visuels de marque en data-URI.
 * `logoWhite` est la déclinaison sur fond sombre : les pixels d'encre noire
 * passent en blanc, le jaune signature est préservé.
 */
export async function prepareAssets() {
    const master = await fetchDataUri(KIT.assets?.logo, 'image/png');
    const { src: logo, ratio } = await trimTransparent(master);
    const logoWhite = await invertInk(logo);
    return { logo, logoWhite, master, ratio };
}

export async function invertInk(dataUri, ink = '#FFFFFF') {
    const img = await loadImage(dataUri);
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    const target = [1, 3, 5].map((i) => parseInt(ink.slice(i, i + 2), 16));
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const p = data.data;
    for (let i = 0; i < p.length; i += 4) {
        if (p[i + 3] < 8) continue;
        // Seuil de luminance : seule l'encre sombre est remplacée, le jaune reste
        if (Math.max(p[i], p[i + 1], p[i + 2]) < 120) {
            p[i] = target[0];
            p[i + 1] = target[1];
            p[i + 2] = target[2];
        }
    }
    ctx.putImageData(data, 0, 0);
    return canvas.toDataURL('image/png');
}

/** Déclinaison monochrome (aplat d'une seule couleur) pour les fonds jaunes. */
export async function flatten(dataUri, color = '#0A0A0A') {
    const img = await loadImage(dataUri);
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/png');
}

/* ------------------------------------------------------------- fabrication */

/** Dimensions d'export en pixels réels (DPI pour l'imprimé, facteur pour le digital). */
export function exportSize(tpl, factor = 1) {
    if (tpl.unit === 'mm') {
        const px = (mm) => Math.round((mm / 25.4) * tpl.dpi * factor);
        return [px(tpl.w), px(tpl.h)];
    }
    return [Math.round(tpl.w * factor), Math.round(tpl.h * factor)];
}

/** Étiquette lisible de la taille d'export. */
export function exportLabel(tpl, factor = 1) {
    const [w, h] = exportSize(tpl, factor);
    const dpi = tpl.unit === 'mm' ? ` · ${Math.round(tpl.dpi * factor)} DPI` : '';
    return `${w} × ${h} px${dpi}`;
}

/**
 * Assemble le SVG complet d'un support.
 * @param {object}  tpl      gabarit
 * @param {object}  content  contenus éditables
 * @param {object}  assets   {logo, logoWhite} en data-URI
 * @param {object}  opts     {withGuides, fontCss, width, height}
 */
export function buildSvg(tpl, content, assets, opts = {}) {
    const inner = tpl.build({
        c: content,
        a: assets,
        ag: KIT.agency || {},
        brand: KIT.brand || {},
    });

    const style = opts.fontCss ? `<style>${opts.fontCss}</style>` : '';
    const overlay = opts.withGuides ? guidesEl(tpl.w, tpl.h, tpl.margin, tpl.dims) : '';
    const size = opts.width
        ? ` width="${opts.width}" height="${opts.height}"`
        : '';

    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"`
        + ` viewBox="0 0 ${tpl.w} ${tpl.h}"${size}`
        + ` shape-rendering="geometricPrecision" text-rendering="geometricPrecision">`
        + style + inner + overlay
        + `</svg>`;
}

/* ------------------------------------------------------------------ export */

const MAX_SIDE = 16000; // limite pratique des canvas navigateur

/** Rasterise un SVG autonome dans un canvas. */
export async function svgToCanvas(svg, width, height, background = null) {
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    try {
        const img = await loadImage(url);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        if (background) {
            ctx.fillStyle = background;
            ctx.fillRect(0, 0, width, height);
        }
        ctx.drawImage(img, 0, 0, width, height);
        return canvas;
    } finally {
        URL.revokeObjectURL(url);
    }
}

const canvasBlob = (canvas, type, quality) =>
    new Promise((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Rasterisation impossible'))), type, quality));

/** Rasterise un SVG autonome en PNG. */
export async function svgToPng(svg, width, height) {
    const canvas = await svgToCanvas(svg, width, height);
    return canvasBlob(canvas, 'image/png');
}

/**
 * Exporte un support en PNG haute définition.
 * @returns {{blob: Blob, filename: string, width: number, height: number, clamped: boolean}}
 */
export async function exportPng(tpl, content, assets, factor = 1) {
    let [w, h] = exportSize(tpl, factor);
    let clamped = false;

    if (Math.max(w, h) > MAX_SIDE) {
        const k = MAX_SIDE / Math.max(w, h);
        w = Math.round(w * k);
        h = Math.round(h * k);
        clamped = true;
    }

    const fontCss = await embeddedFontCss();
    const svg = buildSvg(tpl, content, assets, { fontCss, width: w, height: h });
    const blob = await svgToPng(svg, w, h);

    return { blob, filename: `impakt-studio_${tpl.id}_${w}x${h}.png`, width: w, height: h, clamped };
}

/* --------------------------------------------------------- export PDF */

/**
 * Assemble un PDF d'une page contenant l'image du support.
 * Écrit à la main (pas de dépendance) : catalogue, page au format fini exact,
 * un XObject image JPEG en DCTDecode, la table xref puis la bande-annonce.
 */
function buildPdf({ jpeg, ptW, ptH, title, dpi }) {
    const enc = new TextEncoder();
    const parts = [];
    let length = 0;

    const push = (data) => {
        const bytes = typeof data === 'string' ? enc.encode(data) : data;
        parts.push(bytes);
        length += bytes.length;
    };

    const offsets = [];
    const obj = (n, dict, stream = null) => {
        offsets[n] = length;
        push(`${n} 0 obj\n${dict}\n`);
        if (stream) {
            push('stream\n');
            push(stream);
            push('\nendstream\n');
        }
        push('endobj\n');
    };

    // En-tête + commentaire binaire (signale un fichier non textuel)
    push('%PDF-1.4\n');
    push(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

    const num = (v) => (Math.round(v * 1000) / 1000).toString();
    const escapePdf = (s) => String(s).replace(/([\\()])/g, '\\$1');

    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${num(ptW)} ${num(ptH)}]`
        + ` /TrimBox [0 0 ${num(ptW)} ${num(ptH)}]`
        + ` /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
    obj(4, `<< /Type /XObject /Subtype /Image /Width ${jpeg.width} /Height ${jpeg.height}`
        + ` /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.bytes.length} >>`,
        jpeg.bytes);

    const content = `q\n${num(ptW)} 0 0 ${num(ptH)} 0 0 cm\n/Im0 Do\nQ`;
    obj(5, `<< /Length ${enc.encode(content).length} >>`, content);
    obj(6, `<< /Title (${escapePdf(title)}) /Creator (IMPAKT STUDIO — kit de communication)`
        + ` /Producer (impakt-studio · ${dpi} DPI) >>`);

    // Table des références croisées : chaque entrée pèse exactement 20 octets
    const xrefAt = length;
    const pad = (n) => String(n).padStart(10, '0');
    let xref = `xref\n0 7\n0000000000 65535 f \n`;
    for (let i = 1; i <= 6; i++) xref += `${pad(offsets[i])} 00000 n \n`;
    push(xref);
    push(`trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xrefAt}\n%%EOF\n`);

    return new Blob(parts, { type: 'application/pdf' });
}

/**
 * Exporte un support imprimé en PDF au format fini exact (mm → points PostScript).
 * L'image est encodée en JPEG haute qualité : c'est le seul filtre d'image que
 * l'on peut embarquer fidèlement sans dépendance externe. Pour du vectoriel pur,
 * utiliser l'export SVG.
 */
export async function exportPdf(tpl, content, assets, factor = 1) {
    if (tpl.unit !== 'mm') {
        throw new Error('le PDF est réservé aux supports imprimés (formats en millimètres)');
    }

    let [w, h] = exportSize(tpl, factor);
    let clamped = false;
    if (Math.max(w, h) > MAX_SIDE) {
        const k = MAX_SIDE / Math.max(w, h);
        w = Math.round(w * k);
        h = Math.round(h * k);
        clamped = true;
    }

    const fontCss = await embeddedFontCss();
    const svg = buildSvg(tpl, content, assets, { fontCss, width: w, height: h });
    const canvas = await svgToCanvas(svg, w, h, '#FFFFFF');
    const blob = await canvasBlob(canvas, 'image/jpeg', 0.96);
    const bytes = new Uint8Array(await blob.arrayBuffer());

    const dpi = Math.round((w / (tpl.w / 25.4)));
    const pdf = buildPdf({
        jpeg: { bytes, width: w, height: h },
        ptW: (tpl.w / 25.4) * 72,
        ptH: (tpl.h / 25.4) * 72,
        title: `IMPAKT STUDIO — ${tpl.name}`,
        dpi,
    });

    return {
        blob: pdf,
        filename: `impakt-studio_${tpl.id}_${tpl.w}x${tpl.h}mm_${dpi}dpi.pdf`,
        dpi, width: w, height: h, clamped,
    };
}

/** Exporte le support en SVG vectoriel (transmissible à un imprimeur). */
export async function exportSvg(tpl, content, assets) {
    const fontCss = await embeddedFontCss();
    const [w, h] = exportSize(tpl, 1);
    const svg = buildSvg(tpl, content, assets, { fontCss, width: w, height: h });
    return {
        blob: new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }),
        filename: `impakt-studio_${tpl.id}.svg`,
    };
}

/** Déclenche le téléchargement d'un blob. */
export function download(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
}
