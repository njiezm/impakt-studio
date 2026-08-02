/*
 |----------------------------------------------------------------------
 | Séquences motion design IMPAKT STUDIO
 |----------------------------------------------------------------------
 | Chaque séquence est une fonction de dessin pure : draw(ctx, t, env) où `t`
 | est le temps en secondes. La même fonction sert à l'aperçu animé (boucle
 | requestAnimationFrame), à l'export vidéo (MediaRecorder) et à l'export
 | d'une image d'affiche (frame figée).
 |
 | L'enregistrement se fait en temps réel : MediaRecorder horodate les frames
 | sur l'horloge murale, une capture accélérée produirait une vidéo trop courte.
 */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Progression 0→1 d'un événement démarrant à `start` et durant `dur`. */
const at = (t, start, dur) => clamp01((t - start) / dur);

const easeOut = (p) => 1 - Math.pow(1 - p, 3);
const easeOutExpo = (p) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const easeOutBack = (p) => {
    const c = 1.9, c3 = c + 1;
    return 1 + c3 * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
};
const lerp = (a, b, p) => a + (b - a) * p;

const C = { yellow: '#FFCF1C', black: '#0A0A0A', white: '#FFFFFF', grey: '#1A1A1A', light: '#F0F0F0' };

/* -------------------------------------------------------------- primitives */

function font(ctx, { fs, ff = 'Space Grotesk', w = 700, ls = 0 }) {
    ctx.font = `${w} ${fs}px "${ff}", sans-serif`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${ls}px`;
}

/** Texte plein. */
function txt(ctx, s, o) {
    const { x, y, fill = C.white, align = 'left', up = false, alpha = 1 } = o;
    ctx.save();
    ctx.globalAlpha *= alpha;
    font(ctx, o);
    ctx.fillStyle = fill;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(up ? String(s).toLocaleUpperCase('fr') : String(s), x, y);
    ctx.restore();
}

/** Texte en contour (titre évidé de la charte). */
function txtOutline(ctx, s, o) {
    const { x, y, stroke = C.white, align = 'left', up = false, alpha = 1, sw } = o;
    ctx.save();
    ctx.globalAlpha *= alpha;
    font(ctx, o);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = sw ?? o.fs * 0.022;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    ctx.strokeText(up ? String(s).toLocaleUpperCase('fr') : String(s), x, y);
    ctx.restore();
}

function measure(ctx, s, o) {
    ctx.save();
    font(ctx, o);
    const w = ctx.measureText(s).width;
    ctx.restore();
    return w;
}

/** Texte dont le corps se réduit pour tenir dans `maxWidth` (titres de projets). */
function txtFit(ctx, s, o) {
    const raw = o.up ? String(s).toLocaleUpperCase('fr') : String(s);
    let fs = o.fs;
    let guard = 120;
    while (fs > 6 && guard-- > 0 && measure(ctx, raw, { ...o, fs }) > o.maxWidth) fs *= 0.97;
    txt(ctx, s, { ...o, fs });
}

/** Dessine une image en « cover » dans un cadre arrondi (recadrage centré). */
function drawCover(ctx, img, x, y, w, h, radius = 0) {
    ctx.save();
    ctx.beginPath();
    if (radius && ctx.roundRect) ctx.roundRect(x, y, w, h, radius);
    else ctx.rect(x, y, w, h);
    ctx.clip();
    const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const iw = img.naturalWidth * k, ih = img.naturalHeight * k;
    ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
    ctx.restore();
}

function rrect(ctx, x, y, w, h, r, fill) {
    ctx.save();
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
}

function disc(ctx, cx, cy, rad, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(0, rad), 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
}

/** Étiquette autocollante animée (motif signature). */
function stickerCv(ctx, { x, y, w, h, label, fs = h * 0.5, rot = -3, bg = C.yellow, fg = C.black, alpha = 1 }) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((rot * Math.PI) / 180);
    rrect(ctx, -w / 2, -h / 2, w, h, h * 0.24, bg);
    txt(ctx, label, { x: 0, y: fs * 0.36, fs, w: 700, fill: fg, align: 'center', up: true, ls: fs * 0.1 });
    ctx.restore();
}

/**
 * Surlignage jaune animé : le bloc se dévoile de gauche à droite (`reveal`),
 * exactement comme un coup de feutre. Motif clé des séquences sur fond blanc.
 */
function markerCv(ctx, s, o) {
    const { x, y, fs, fill = C.black, bg = C.yellow, up = true, reveal = 1, align = 'left', pad = fs * 0.16, alpha = 1 } = o;
    const raw = up ? String(s).toLocaleUpperCase('fr') : String(s);
    const width = measure(ctx, raw, o);
    const left = align === 'center' ? x - width / 2 : align === 'right' ? x - width : x;

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.beginPath();
    ctx.rect(left - pad, y - fs * 0.8, (width + pad * 2) * clamp01(reveal), fs * 1.04);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.restore();

    txt(ctx, s, { ...o, fill, align, up, alpha });
}

/** Étoile pleine — notation d'un témoignage. */
function star(ctx, cx, cy, rad, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
        const a = (Math.PI / 5) * i - Math.PI / 2;
        const rr = i % 2 === 0 ? rad : rad * 0.44;
        ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
}

/** Anneaux d'impact : la signature visuelle du nom « IMPAKT ». */
function rings(ctx, cx, cy, p, color, max, width) {
    if (p <= 0 || p >= 1) return;
    ctx.save();
    for (let i = 0; i < 3; i++) {
        const q = clamp01(p - i * 0.14);
        if (q <= 0 || q >= 1) continue;
        ctx.globalAlpha = (1 - q) * 0.7;
        ctx.beginPath();
        ctx.arc(cx, cy, easeOut(q) * max, 0, Math.PI * 2);
        ctx.strokeStyle = color;
        ctx.lineWidth = width * (1 - q);
        ctx.stroke();
    }
    ctx.restore();
}

/** Secousse décroissante appliquée après un impact. */
function shake(ctx, p, amp) {
    if (p <= 0 || p >= 1) return;
    const d = (1 - p) * amp;
    ctx.translate(Math.sin(p * 42) * d, Math.cos(p * 33) * d * 0.6);
}

/** Dessine une image en la contenant dans une boîte (préserve le ratio). */
function fitImage(ctx, img, x, y, w, h) {
    if (!img) return;
    const k = Math.min(w / img.naturalWidth, h / img.naturalHeight);
    const iw = img.naturalWidth * k, ih = img.naturalHeight * k;
    ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
}

/* ------------------------------------------------------------- séquences */

export const SCENES = [
    /* =================================================================
     | 01 — Habillage logo « impact »
     ================================================================= */
    {
        id: 'logo-impact',
        name: 'Habillage logo — Impact',
        w: 1920, h: 1080, duration: 4.6, fps: 30, poster: 1.2,
        ratio: '16:9', tone: 'sombre',
        usage: 'Générique d’ouverture et de fermeture des vidéos, bumper YouTube.',
        draw(ctx, t, e) {
            const W = this.w, H = this.h;
            const cx = W / 2, cy = 470;

            ctx.fillStyle = C.black;
            ctx.fillRect(0, 0, W, H);
            disc(ctx, 120, 980, 320, C.grey, 0.9);
            disc(ctx, 1840, 90, 240, C.grey, 0.6);

            ctx.save();
            shake(ctx, at(t, 0.95, 0.35), 16);

            // Bandeau jaune qui balaie l'écran
            const wipe = easeOutExpo(at(t, 0.05, 0.75));
            ctx.fillStyle = C.yellow;
            ctx.fillRect(0, cy - 160, W * wipe, 320);

            // Le logo maître s'écrase sur le bandeau
            const pLogo = at(t, 0.5, 0.5);
            if (pLogo > 0) {
                const s = lerp(1.75, 1, easeOutBack(pLogo));
                ctx.save();
                ctx.globalAlpha = Math.min(1, pLogo * 3);
                ctx.translate(cx, cy);
                ctx.scale(s, s);
                fitImage(ctx, e.logo, -380, -170, 760, 340);
                ctx.restore();
            }
            rings(ctx, cx, cy, at(t, 0.92, 0.9), C.black, 620, 16);
            ctx.restore();

            // Signature de marque
            const pSig = at(t, 1.3, 0.6);
            if (pSig > 0) {
                txt(ctx, e.ag.claim, {
                    x: cx, y: 730 - (1 - easeOut(pSig)) * 30, fs: 40, ff: 'Inter', w: 600,
                    fill: C.light, align: 'center', ls: lerp(30, 10, easeOut(pSig)), up: true, alpha: pSig,
                });
            }

            // Les expertises entrent une à une
            const services = e.ag.services || [];
            services.forEach((sv, i) => {
                const p = at(t, 2.0 + i * 0.22, 0.5);
                if (p <= 0) return;
                const step = W / (services.length + 1);
                const x = step * (i + 1);
                const y = 880 + (1 - easeOutExpo(p)) * 70;
                disc(ctx, x, y - 62, 9, C.yellow, p);
                txt(ctx, sv, { x, y, fs: 34, w: 700, fill: C.white, align: 'center', ls: 3, up: true, alpha: p });
            });

            // Coordonnées finales
            const pEnd = at(t, 3.4, 0.6);
            if (pEnd > 0) {
                ctx.fillStyle = C.yellow;
                ctx.globalAlpha = pEnd;
                ctx.fillRect(0, H - 12, W * easeOutExpo(pEnd), 12);
                ctx.globalAlpha = 1;
                txt(ctx, `${e.ag.site}   ·   ${e.ag.phone}`, {
                    x: cx, y: H - 46, fs: 30, ff: 'Inter', w: 600, fill: C.light,
                    align: 'center', ls: 4, up: true, alpha: pEnd,
                });
            }
        },
    },

    /* =================================================================
     | 02 — Slogan cinétique (carré)
     ================================================================= */
    {
        id: 'slogan-kinetique',
        name: 'Slogan cinétique',
        w: 1080, h: 1080, duration: 5.4, fps: 30, poster: 1.8,
        ratio: '1:1', tone: 'sombre',
        usage: 'Post animé pour le fil Instagram / LinkedIn.',
        draw(ctx, t, e) {
            const W = this.w, H = this.h;
            const partA = ['ON NE', 'FAIT PAS', 'DU BRUIT.'];
            const partB = ['ON FAIT', 'DE', 'L’IMPAKT.'];

            ctx.fillStyle = C.black;
            ctx.fillRect(0, 0, W, H);
            disc(ctx, 1040, 60, 190, C.grey, 0.85);

            // Première phrase : les lignes montent l'une après l'autre
            partA.forEach((line, i) => {
                const p = at(t, 0.25 + i * 0.3, 0.55);
                if (p <= 0) return;
                const y = 400 + i * 130 + (1 - easeOutExpo(p)) * 90;
                ctx.save();
                ctx.beginPath();
                ctx.rect(0, 400 + i * 130 - 105, W, 125);
                ctx.clip();
                const o = { x: 80, y, fs: 112, w: 700, ls: -2, up: true };
                if (i === 1) txtOutline(ctx, line, { ...o, stroke: C.white });
                else txt(ctx, line, { ...o, fill: i === 2 ? C.yellow : C.white });
                ctx.restore();
            });

            // Bascule : volet jaune diagonal
            const pFlip = at(t, 2.35, 0.65);
            if (pFlip > 0) {
                const q = easeInOut(pFlip);
                ctx.save();
                ctx.beginPath();
                ctx.moveTo(0, H - (H + 420) * q);
                ctx.lineTo(W, H - (H + 420) * q + 420);
                ctx.lineTo(W, H * 2);
                ctx.lineTo(0, H * 2);
                ctx.closePath();
                ctx.fillStyle = C.yellow;
                ctx.fill();
                ctx.clip();

                // Seconde phrase, sur le volet jaune
                partB.forEach((line, i) => {
                    const p = at(t, 2.9 + i * 0.26, 0.5);
                    if (p <= 0) return;
                    const y = 430 + i * 132 + (1 - easeOutExpo(p)) * 60;
                    const o = { x: 80, y, fs: i === 2 ? 128 : 108, w: 700, ls: -2, up: true, alpha: p };
                    txt(ctx, line, { ...o, fill: i === 2 ? C.white : C.black });
                });

                // Cartouche de fin
                const pEnd = at(t, 4.1, 0.6);
                if (pEnd > 0) {
                    const h = 200 * easeOutExpo(pEnd);
                    ctx.fillStyle = C.black;
                    ctx.fillRect(0, H - h, W, h);
                    if (pEnd > 0.4) {
                        const a = at(t, 4.4, 0.5);
                        fitImage(ctx, e.logoWhite, 70, H - 150, 300, 110);
                        txt(ctx, e.ag.site, {
                            x: W - 70, y: H - 88, fs: 30, ff: 'Inter', w: 600,
                            fill: C.yellow, align: 'right', ls: 3, up: true, alpha: a,
                        });
                    }
                }
                ctx.restore();
            }

            // Étiquette persistante en haut
            stickerCv(ctx, {
                x: 80, y: 150, w: 330, h: 66, label: e.ag.claim.split('·')[0].trim(),
                fs: 26, alpha: at(t, 0, 0.5) * (pFlip > 0.5 ? 1 - at(t, 2.6, 0.4) : 1),
            });
        },
    },

    /* =================================================================
     | 03 — Story verticale : les expertises
     ================================================================= */
    {
        id: 'story-services',
        name: 'Story — Nos expertises',
        w: 1080, h: 1920, duration: 6.2, fps: 30, poster: 3,
        ratio: '9:16', tone: 'sombre',
        usage: 'Story Instagram / Reel de présentation des services.',
        draw(ctx, t, e) {
            const W = this.w, H = this.h;
            const services = e.ag.services || [];
            const details = [
                'Identité, logo, charte, positionnement.',
                'Tournage, montage, motion design.',
                'Sites vitrines, e-commerce, refonte.',
                'Réseaux sociaux, contenu, publicité.',
            ];

            ctx.fillStyle = C.black;
            ctx.fillRect(0, 0, W, H);
            disc(ctx, 1080, 420, 300, C.grey, 0.8);
            disc(ctx, 0, 1500, 240, C.grey, 0.55);

            // Barre de progression façon story
            ctx.fillStyle = 'rgba(255,255,255,.22)';
            ctx.fillRect(90, 120, W - 180, 8);
            ctx.fillStyle = C.yellow;
            ctx.fillRect(90, 120, (W - 180) * clamp01(t / this.duration), 8);

            // En-tête
            const pHead = at(t, 0.1, 0.6);
            ctx.save();
            ctx.globalAlpha = pHead;
            fitImage(ctx, e.logoWhite, 90, 200 + (1 - easeOut(pHead)) * 30, 280, 120);
            ctx.restore();

            const pTitle = at(t, 0.5, 0.6);
            if (pTitle > 0) {
                txt(ctx, 'NOS', { x: 90, y: 480 + (1 - easeOutExpo(pTitle)) * 40, fs: 104, w: 700, fill: C.white, ls: -2, up: true, alpha: pTitle });
                txt(ctx, 'EXPERTISES', { x: 90, y: 580 + (1 - easeOutExpo(pTitle)) * 40, fs: 104, w: 700, fill: C.yellow, ls: -2, up: true, alpha: pTitle });
            }

            // Les 4 blocs arrivent en cascade
            services.forEach((sv, i) => {
                const p = at(t, 1.2 + i * 0.45, 0.6);
                if (p <= 0) return;
                const y = 760 + i * 200;
                const dx = (1 - easeOutExpo(p)) * -180;
                ctx.save();
                ctx.globalAlpha = p;
                ctx.translate(dx, 0);
                ctx.fillStyle = 'rgba(255,255,255,.18)';
                ctx.fillRect(90, y - 40, (W - 180) * easeOut(p), 2);
                txt(ctx, String(i + 1).padStart(2, '0'), { x: 90, y: y + 52, fs: 62, w: 700, fill: C.yellow });
                txt(ctx, sv, { x: 230, y: y + 34, fs: 56, w: 700, fill: C.white, ls: 0.5, up: true });
                txt(ctx, details[i] || '', { x: 230, y: y + 82, fs: 30, ff: 'Inter', w: 400, fill: C.light, alpha: 0.75 });
                ctx.restore();
            });

            // Carte de fin qui remonte
            const pEnd = at(t, 4.6, 0.8);
            if (pEnd > 0) {
                const h = 560 * easeOutExpo(pEnd);
                ctx.save();
                ctx.beginPath();
                ctx.rect(0, H - h, W, h);
                ctx.clip();
                ctx.fillStyle = C.yellow;
                ctx.fillRect(0, H - 560, W, 560);
                txt(ctx, 'DEVIS', { x: 90, y: H - 380, fs: 128, w: 700, fill: C.black, ls: -3, up: true });
                txt(ctx, 'GRATUIT', { x: 90, y: H - 250, fs: 128, w: 700, fill: C.white, ls: -3, up: true });
                txt(ctx, `${e.ag.phone}   ·   ${e.ag.site}`, {
                    x: 90, y: H - 150, fs: 34, ff: 'Inter', w: 600, fill: C.black,
                });
                txt(ctx, 'réponse en 48 h', { x: 90, y: H - 80, fs: 56, ff: 'Caveat', w: 700, fill: C.black });
                ctx.restore();
            }
        },
    },

    /* =================================================================
     | 04 — Promo « devis gratuit »
     ================================================================= */
    {
        id: 'promo-devis',
        name: 'Promo — Devis gratuit',
        w: 1920, h: 1080, duration: 5, fps: 30, poster: 2.4,
        ratio: '16:9', tone: 'sombre',
        usage: 'Publicité courte, écran d’attente en salon, bannière vidéo.',
        draw(ctx, t, e) {
            const W = this.w, H = this.h;

            ctx.fillStyle = C.black;
            ctx.fillRect(0, 0, W, H);

            // Bande diagonale jaune qui traverse l'écran
            const pSweep = easeInOut(at(t, 0, 0.9));
            ctx.save();
            ctx.translate(W / 2, H / 2);
            ctx.rotate((-12 * Math.PI) / 180);
            ctx.fillStyle = C.yellow;
            ctx.fillRect(-W, -260, W * 2 * pSweep, 520);
            ctx.restore();

            // Accroche
            const p1 = at(t, 0.7, 0.5);
            if (p1 > 0) {
                ctx.save();
                shake(ctx, at(t, 0.85, 0.3), 10);
                txt(ctx, 'DEVIS GRATUIT', {
                    x: W / 2, y: 520 + (1 - easeOutBack(p1)) * 40, fs: 168, w: 700,
                    fill: C.black, align: 'center', ls: -4, up: true, alpha: p1,
                });
                ctx.restore();
            }

            const p2 = at(t, 1.3, 0.5);
            if (p2 > 0) {
                txtOutline(ctx, 'RÉPONSE EN 48 HEURES', {
                    x: W / 2, y: 620, fs: 76, w: 700, stroke: C.black,
                    align: 'center', ls: 2, up: true, alpha: p2, sw: 2.5,
                });
            }

            // Coordonnées
            const p3 = at(t, 2.0, 0.6);
            if (p3 > 0) {
                stickerCv(ctx, {
                    x: W / 2 - 380, y: 760, w: 760, h: 110, label: e.ag.phone,
                    fs: 58, bg: C.black, fg: C.yellow, rot: -2, alpha: p3,
                });
                txt(ctx, e.ag.site, {
                    x: W / 2, y: 940, fs: 36, ff: 'Inter', w: 600, fill: C.light,
                    align: 'center', ls: 5, up: true, alpha: p3,
                });
            }

            // Logo en tête
            const p0 = at(t, 0.4, 0.5);
            ctx.save();
            ctx.globalAlpha = p0;
            fitImage(ctx, e.logoWhite, 90, 90, 300, 130);
            ctx.restore();

            // Flash de sortie : plein jaune + logotype noir
            const pFlash = at(t, 4.1, 0.5);
            if (pFlash > 0) {
                ctx.save();
                ctx.globalAlpha = easeOut(pFlash);
                ctx.fillStyle = C.yellow;
                ctx.fillRect(0, 0, W, H);
                ctx.globalAlpha = 1;
                fitImage(ctx, e.logo, W / 2 - 340, H / 2 - 170, 680, 300);
                txt(ctx, e.ag.claim, {
                    x: W / 2, y: H / 2 + 210, fs: 32, ff: 'Inter', w: 600, fill: C.black,
                    align: 'center', ls: 8, up: true, alpha: at(t, 4.35, 0.4),
                });
                ctx.restore();
            }
        },
    },
];

/* =====================================================================
 | Séquences sur fond clair & formats complémentaires
 ===================================================================== */

SCENES.push(
    /* -----------------------------------------------------------------
     | 05 — Habillage logo sur fond blanc
     ----------------------------------------------------------------- */
    {
        id: 'logo-clair',
        name: 'Habillage logo — fond blanc',
        w: 1920, h: 1080, duration: 4.4, fps: 30, poster: 1.4,
        ratio: '16:9', tone: 'clair',
        usage: 'Générique clair : vidéos tournées en extérieur, interviews, tutoriels.',
        draw(ctx, t, e) {
            const W = this.w, H = this.h;
            const cy = 460;

            ctx.fillStyle = C.white;
            ctx.fillRect(0, 0, W, H);
            disc(ctx, 1880, 70, 260, C.yellow, 0.16);
            disc(ctx, 60, 1010, 220, '#F2F2F2');

            ctx.save();
            shake(ctx, at(t, 0.95, 0.32), 12);

            // Le bandeau jaune balaie, le logo d'encre vient s'y poser
            const wipe = easeOutExpo(at(t, 0.05, 0.75));
            ctx.fillStyle = C.yellow;
            ctx.fillRect(0, cy - 150, W * wipe, 300);

            const pLogo = at(t, 0.5, 0.5);
            if (pLogo > 0) {
                const s = lerp(1.7, 1, easeOutBack(pLogo));
                ctx.save();
                ctx.globalAlpha = Math.min(1, pLogo * 3);
                ctx.translate(W / 2, cy);
                ctx.scale(s, s);
                fitImage(ctx, e.logo, -360, -160, 720, 320);
                ctx.restore();
            }
            rings(ctx, W / 2, cy, at(t, 0.92, 0.9), C.black, 600, 12);
            ctx.restore();

            const pSig = at(t, 1.35, 0.6);
            if (pSig > 0) {
                txt(ctx, e.ag.claim, {
                    x: W / 2, y: 720 - (1 - easeOut(pSig)) * 26, fs: 38, ff: 'Inter', w: 600,
                    fill: C.black, align: 'center', ls: lerp(28, 9, easeOut(pSig)), up: true, alpha: pSig,
                });
            }

            const services = e.ag.services || [];
            services.forEach((sv, i) => {
                const p = at(t, 1.95 + i * 0.2, 0.5);
                if (p <= 0) return;
                const step = W / (services.length + 1);
                const x = step * (i + 1);
                const y = 870 + (1 - easeOutExpo(p)) * 60;
                disc(ctx, x, y - 60, 9, C.yellow, p);
                txt(ctx, sv, { x, y, fs: 32, w: 700, fill: C.black, align: 'center', ls: 3, up: true, alpha: p });
            });

            const pEnd = at(t, 3.3, 0.6);
            if (pEnd > 0) {
                ctx.fillStyle = C.black;
                ctx.fillRect(0, H - 74, W * easeOutExpo(pEnd), 74);
                txt(ctx, `${e.ag.site}   ·   ${e.ag.phone}`, {
                    x: W / 2, y: H - 26, fs: 28, ff: 'Inter', w: 600, fill: C.yellow,
                    align: 'center', ls: 4, up: true, alpha: at(t, 3.5, 0.4),
                });
            }
        },
    },

    /* -----------------------------------------------------------------
     | 06 — Post animé fond blanc, surlignage au feutre
     ----------------------------------------------------------------- */
    {
        id: 'post-clair-anime',
        name: 'Post animé — fond blanc',
        w: 1080, h: 1080, duration: 5.2, fps: 30, poster: 2.6,
        ratio: '1:1', tone: 'clair',
        usage: 'Post carré animé pour le fil : le surlignage jaune se trace à l’écran.',
        draw(ctx, t, e) {
            const W = this.w, H = this.h;

            ctx.fillStyle = C.white;
            ctx.fillRect(0, 0, W, H);
            disc(ctx, 1050, 40, 165, C.yellow);
            disc(ctx, 30, 1060, 130, '#F2F2F2');

            stickerCv(ctx, {
                x: 72, y: 84, w: 260, h: 56, label: 'CONSEIL N°02', fs: 24,
                bg: C.black, fg: C.yellow, alpha: at(t, 0.1, 0.45),
            });

            // Ligne 1
            const p1 = at(t, 0.5, 0.5);
            if (p1 > 0) {
                ctx.save();
                ctx.beginPath();
                ctx.rect(0, 300, W, 140);
                ctx.clip();
                txt(ctx, 'VOTRE SITE', {
                    x: 72, y: 420 + (1 - easeOutExpo(p1)) * 80, fs: 104, w: 700,
                    fill: C.black, ls: -2, up: true,
                });
                ctx.restore();
            }

            // Ligne 2 : le feutre se trace
            const p2 = at(t, 1.1, 0.55);
            const pStroke = at(t, 1.35, 0.7);
            if (p2 > 0) {
                markerCv(ctx, 'DOIT VENDRE', {
                    x: 72, y: 560, fs: 104, w: 700, ls: -2, up: true,
                    reveal: easeInOut(pStroke), alpha: p2,
                });
            }

            // Ligne 3
            const p3 = at(t, 1.9, 0.5);
            if (p3 > 0) {
                ctx.save();
                ctx.beginPath();
                ctx.rect(0, 600, W, 140);
                ctx.clip();
                txt(ctx, 'PAS JUSTE PLAIRE.', {
                    x: 72, y: 700 + (1 - easeOutExpo(p3)) * 70, fs: 82, w: 700,
                    fill: C.black, ls: -1.5, up: true,
                });
                ctx.restore();
            }

            // Accent manuscrit
            const p4 = at(t, 2.6, 0.5);
            if (p4 > 0) {
                ctx.save();
                ctx.translate(78, 810);
                ctx.rotate((-3 * Math.PI) / 180);
                txt(ctx, 'on t’explique →', { x: 0, y: 0, fs: 60, ff: 'Caveat', w: 700, fill: C.black, alpha: p4 });
                ctx.restore();
            }

            // Pied de page
            const p5 = at(t, 3.2, 0.6);
            if (p5 > 0) {
                ctx.fillStyle = C.black;
                ctx.fillRect(72, 866, (W - 144) * easeOutExpo(p5), 3);
                fitImage(ctx, e.logo, 72, 900, 260, 120);
                txt(ctx, e.ag.site, {
                    x: 1008, y: 972, fs: 28, ff: 'Inter', w: 600, fill: C.black,
                    align: 'right', ls: 2, up: true, alpha: p5,
                });
            }
        },
    },

    /* -----------------------------------------------------------------
     | 07 — Carrousel 4:5 des expertises, fond blanc
     ----------------------------------------------------------------- */
    {
        id: 'carrousel-clair',
        name: 'Carrousel 4:5 — fond blanc',
        w: 1080, h: 1350, duration: 5.8, fps: 30, poster: 3.4,
        ratio: '4:5', tone: 'clair',
        usage: 'Format portrait : occupe le maximum d’écran dans le fil Instagram.',
        draw(ctx, t, e) {
            const W = this.w, H = this.h;
            const services = e.ag.services || [];
            const details = [
                'Identité, logo, charte, positionnement.',
                'Tournage, montage, motion design.',
                'Sites vitrines, e-commerce, refonte.',
                'Réseaux sociaux, contenu, publicité.',
            ];

            ctx.fillStyle = C.white;
            ctx.fillRect(0, 0, W, H);
            disc(ctx, 1060, 1340, 190, C.yellow);
            disc(ctx, 20, 260, 130, '#F4F4F4');

            const pHead = at(t, 0.05, 0.5);
            ctx.save();
            ctx.globalAlpha = pHead;
            fitImage(ctx, e.logo, 80, 90, 250, 110);
            ctx.restore();

            const pT1 = at(t, 0.45, 0.5);
            if (pT1 > 0) {
                txt(ctx, 'NOS', {
                    x: 80, y: 380 + (1 - easeOutExpo(pT1)) * 50, fs: 96, w: 700,
                    fill: C.black, ls: -2, up: true, alpha: pT1,
                });
            }
            const pT2 = at(t, 0.8, 0.5);
            if (pT2 > 0) {
                markerCv(ctx, 'EXPERTISES', {
                    x: 80, y: 490, fs: 96, w: 700, ls: -2, up: true,
                    reveal: easeInOut(at(t, 0.95, 0.6)), alpha: pT2,
                });
            }

            services.forEach((sv, i) => {
                const p = at(t, 1.6 + i * 0.42, 0.55);
                if (p <= 0) return;
                const y = 660 + i * 140;
                ctx.save();
                ctx.globalAlpha = p;
                ctx.translate((1 - easeOutExpo(p)) * -140, 0);
                ctx.fillStyle = 'rgba(0,0,0,.12)';
                ctx.fillRect(80, y - 46, (W - 160) * easeOut(p), 2);
                disc(ctx, 96, y - 12, 15, C.yellow);
                txt(ctx, sv, { x: 138, y, fs: 52, w: 700, fill: C.black, ls: .5, up: true });
                txt(ctx, details[i] || '', { x: 138, y: y + 44, fs: 27, ff: 'Inter', w: 400, fill: C.black, alpha: .65 });
                ctx.restore();
            });

            const pEnd = at(t, 4.2, 0.7);
            if (pEnd > 0) {
                stickerCv(ctx, {
                    x: 80, y: 1200, w: 340 * easeOutExpo(pEnd), h: 76, label: pEnd > 0.5 ? 'PARLONS-EN' : '',
                    fs: 30, bg: C.black, fg: C.yellow, rot: -2,
                });
                txt(ctx, `${e.ag.phone}  ·  ${e.ag.site}`, {
                    x: 1000, y: 1252, fs: 26, ff: 'Inter', w: 600, fill: C.black,
                    align: 'right', alpha: at(t, 4.6, 0.5),
                });
            }
        },
    },

    /* -----------------------------------------------------------------
     | 08 — Offre flash verticale
     ----------------------------------------------------------------- */
    {
        id: 'offre-flash',
        name: 'Offre flash 9:16',
        w: 1080, h: 1920, duration: 5.4, fps: 30, poster: 2.8,
        ratio: '9:16', tone: 'sombre',
        usage: 'Story promotionnelle : offre limitée, lancement, opération commerciale.',
        draw(ctx, t, e) {
            const W = this.w, H = this.h;

            ctx.fillStyle = C.black;
            ctx.fillRect(0, 0, W, H);

            // Pastille jaune qui tourne lentement derrière le message
            const pBadge = at(t, 0.1, 0.7);
            if (pBadge > 0) {
                ctx.save();
                ctx.translate(W / 2, 860);
                ctx.rotate(t * 0.22);
                ctx.globalAlpha = 0.95 * pBadge;
                const s = easeOutBack(pBadge);
                ctx.scale(s, s);
                ctx.beginPath();
                for (let i = 0; i < 24; i++) {
                    const a = (Math.PI * 2 * i) / 24;
                    const rr = i % 2 === 0 ? 470 : 430;
                    ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr);
                }
                ctx.closePath();
                ctx.fillStyle = C.yellow;
                ctx.fill();
                ctx.restore();
            }

            // Anneau pulsé
            const pulse = 0.5 + 0.5 * Math.sin(t * 4.2);
            ctx.save();
            ctx.globalAlpha = 0.35 * pBadge;
            ctx.beginPath();
            ctx.arc(W / 2, 860, 500 + pulse * 26, 0, Math.PI * 2);
            ctx.strokeStyle = C.yellow;
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.restore();

            const pHead = at(t, 0.35, 0.5);
            ctx.save();
            ctx.globalAlpha = pHead;
            fitImage(ctx, e.logoWhite, 90, 250, 280, 120);
            ctx.restore();

            const words = ['AUDIT', 'DE MARQUE', 'OFFERT'];
            words.forEach((wd, i) => {
                const p = at(t, 0.9 + i * 0.26, 0.5);
                if (p <= 0) return;
                ctx.save();
                shake(ctx, at(t, 1.0 + i * 0.26, 0.25), 8);
                txt(ctx, wd, {
                    x: W / 2, y: 760 + i * 118, fs: i === 1 ? 96 : 118, w: 700,
                    fill: C.black, align: 'center', ls: -3, up: true, alpha: p,
                });
                ctx.restore();
            });

            const pSub = at(t, 2.1, 0.5);
            if (pSub > 0) {
                txt(ctx, 'jusqu’au 30 du mois', {
                    x: W / 2, y: 1120, fs: 66, ff: 'Caveat', w: 700,
                    fill: C.black, align: 'center', alpha: pSub,
                });
            }

            const pCta = at(t, 2.7, 0.6);
            if (pCta > 0) {
                stickerCv(ctx, {
                    x: 120, y: 1450, w: 840, h: 120, label: e.ag.phone,
                    fs: 58, bg: C.yellow, fg: C.black, rot: -2, alpha: pCta,
                });
                txt(ctx, e.ag.site, {
                    x: W / 2, y: 1640, fs: 34, ff: 'Inter', w: 600, fill: C.light,
                    align: 'center', ls: 5, up: true, alpha: pCta,
                });
            }

            // Flash de sortie
            const pFlash = at(t, 4.5, 0.45);
            if (pFlash > 0) {
                ctx.save();
                ctx.globalAlpha = easeOut(pFlash);
                ctx.fillStyle = C.yellow;
                ctx.fillRect(0, 0, W, H);
                ctx.globalAlpha = 1;
                fitImage(ctx, e.logo, W / 2 - 320, H / 2 - 160, 640, 300);
                ctx.restore();
            }
        },
    },

    /* -----------------------------------------------------------------
     | 09 — Témoignage client, fond blanc
     ----------------------------------------------------------------- */
    {
        id: 'temoignage-clair',
        name: 'Témoignage client — fond blanc',
        w: 1080, h: 1080, duration: 5.6, fps: 30, poster: 3.2,
        ratio: '1:1', tone: 'clair',
        usage: 'Preuve sociale : avis client, note, retour de mission.',
        draw(ctx, t, e) {
            const W = this.w, H = this.h;
            const quote = ['« Ils ont compris', 'notre marque mieux', 'que nous. »'];

            ctx.fillStyle = C.white;
            ctx.fillRect(0, 0, W, H);
            disc(ctx, 1060, 1060, 170, C.yellow);
            disc(ctx, 20, 40, 120, '#F4F4F4');

            const pHead = at(t, 0.05, 0.45);
            ctx.save();
            ctx.globalAlpha = pHead;
            fitImage(ctx, e.logo, 72, 80, 230, 100);
            ctx.restore();

            // Les cinq étoiles apparaissent une à une
            for (let i = 0; i < 5; i++) {
                const p = at(t, 0.45 + i * 0.14, 0.35);
                if (p <= 0) continue;
                const s = easeOutBack(p);
                ctx.save();
                ctx.translate(96 + i * 88, 320);
                ctx.scale(s, s);
                star(ctx, 0, 0, 34, C.yellow, Math.min(1, p * 2));
                ctx.restore();
            }

            quote.forEach((line, i) => {
                const p = at(t, 1.4 + i * 0.3, 0.55);
                if (p <= 0) return;
                ctx.save();
                ctx.globalAlpha = p;
                ctx.beginPath();
                ctx.rect(0, 400 + i * 110, W, 110);
                ctx.clip();
                txt(ctx, line, {
                    x: 72, y: 490 + i * 110 + (1 - easeOutExpo(p)) * 60, fs: 72, w: 700,
                    fill: C.black, ls: -1.5, up: true,
                });
                ctx.restore();
            });

            const pAuthor = at(t, 2.9, 0.5);
            if (pAuthor > 0) {
                ctx.fillStyle = C.black;
                ctx.fillRect(72, 800, 120 * easeOutExpo(pAuthor), 5);
                txt(ctx, 'MARIE L.', { x: 72, y: 872, fs: 40, w: 700, fill: C.black, up: true, ls: 1, alpha: pAuthor });
                txt(ctx, 'Restauratrice · Le Robert', { x: 72, y: 912, fs: 26, ff: 'Inter', w: 400, fill: C.black, alpha: pAuthor * 0.65 });
            }

            const pEnd = at(t, 3.9, 0.6);
            if (pEnd > 0) {
                markerCv(ctx, 'À VOTRE TOUR', {
                    x: 72, y: 1010, fs: 44, w: 700, ls: 1, up: true,
                    reveal: easeInOut(at(t, 4.1, 0.55)), alpha: pEnd,
                });
                txt(ctx, e.ag.site, {
                    x: 1008, y: 1010, fs: 26, ff: 'Inter', w: 600, fill: C.black,
                    align: 'right', ls: 2, up: true, alpha: at(t, 4.5, 0.4),
                });
            }
        },
    },
);

/* =====================================================================
 | Showreel des réalisations — versions fond noir et fond blanc
 |---------------------------------------------------------------------
 | Séquence longue, construite à partir des projets publiés du site. La durée
 | s'adapte au nombre de réalisations. Les projets sans visuel déposé reçoivent
 | une tuile de marque : on ne dessine jamais d'image d'un domaine tiers, qui
 | « contaminerait » le canvas et rendrait tout export impossible.
 ===================================================================== */

const REEL_INTRO = 2.4;
const REEL_PER_ITEM = 2.1;
const REEL_OUTRO = 3.4;

const REEL_PALETTES = {
    sombre: {
        bg: C.black, ink: C.white, sub: C.light, panel: C.grey,
        veil: 'rgba(255,255,255,.16)', logo: 'logoWhite', label: 'fond noir',
    },
    clair: {
        bg: C.white, ink: C.black, sub: C.black, panel: '#F2F2F2',
        veil: 'rgba(0,0,0,.12)', logo: 'logo', label: 'fond blanc',
    },
};

/** Tuile de repli pour un projet sans visuel : composition 100 % de marque. */
function placeholderTile(ctx, x, y, w, h, index, item, pal) {
    const alt = index % 2 === 1;
    const base = alt ? C.black : C.yellow;
    const over = alt ? C.yellow : C.black;

    ctx.save();
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, 24);
    else ctx.rect(x, y, w, h);
    ctx.clip();

    ctx.fillStyle = base;
    ctx.fillRect(x, y, w, h);
    disc(ctx, x + w, y, h * 0.52, over, 0.16);
    disc(ctx, x, y + h, h * 0.34, over, 0.12);
    ctx.fillStyle = over;
    ctx.fillRect(x, y + h * 0.55, w, 6);

    txtFit(ctx, item.category || 'PROJET', {
        x: x + 48, y: y + h * 0.48, fs: h * 0.14, w: 700,
        fill: alt ? C.white : C.black, up: true, ls: 2, maxWidth: w - 96,
    });
    txt(ctx, 'VISUEL À VENIR', {
        x: x + 48, y: y + h * 0.7, fs: h * 0.048, ff: 'Inter', w: 600,
        fill: over, up: true, ls: 5, alpha: 0.85,
    });
    ctx.restore();
}

/**
 * Fabrique les deux showreels à partir des réalisations publiées.
 * @param {Array<{title,category,year,client,img}>} projects
 */
export function showreelScenes(projects = []) {
    const items = projects.slice(0, 8);
    if (!items.length) return [];

    const duration = +(REEL_INTRO + items.length * REEL_PER_ITEM + REEL_OUTRO).toFixed(1);

    const make = (tone) => ({
        id: `showreel-realisations${tone === 'clair' ? '-clair' : ''}`,
        name: `Showreel réalisations — ${REEL_PALETTES[tone].label}`,
        w: 1920, h: 1080, duration, fps: 30,
        poster: +(REEL_INTRO + REEL_PER_ITEM * 0.55).toFixed(2),
        ratio: '16:9', tone,
        usage: `Présentation du portfolio (${items.length} réalisations) : site, YouTube, écran de salon, rendez-vous client.`,

        draw(ctx, t, e) {
            const W = this.w, H = this.h;
            const pal = REEL_PALETTES[tone];
            const logo = e[pal.logo];

            ctx.fillStyle = pal.bg;
            ctx.fillRect(0, 0, W, H);
            disc(ctx, 1900, 40, 200, tone === 'clair' ? C.yellow : C.grey, tone === 'clair' ? 0.18 : 0.7);

            /* ---------------------------------------------------- intro */
            if (t < REEL_INTRO) {
                const wipe = easeOutExpo(at(t, 0.05, 0.7));
                ctx.fillStyle = C.yellow;
                ctx.fillRect(0, 430, W * wipe, 240);

                const pLogo = at(t, 0.45, 0.5);
                if (pLogo > 0) {
                    const s = lerp(1.5, 1, easeOutBack(pLogo));
                    ctx.save();
                    ctx.globalAlpha = Math.min(1, pLogo * 3);
                    ctx.translate(W / 2, 550);
                    ctx.scale(s, s);
                    fitImage(ctx, e.logo, -300, -130, 600, 260);
                    ctx.restore();
                }
                rings(ctx, W / 2, 550, at(t, 0.85, 0.8), C.black, 520, 12);

                const pTitle = at(t, 1.25, 0.6);
                if (pTitle > 0) {
                    txt(ctx, 'NOS RÉALISATIONS', {
                        x: W / 2, y: 800 - (1 - easeOut(pTitle)) * 24, fs: 62, w: 700,
                        fill: pal.ink, align: 'center', ls: lerp(24, 8, easeOut(pTitle)),
                        up: true, alpha: pTitle,
                    });
                }
                return;
            }

            /* --------------------------------------------- bandeau fixe */
            fitImage(ctx, logo, 90, 66, 210, 92);
            txt(ctx, 'RÉALISATIONS', {
                x: W - 90, y: 128, fs: 26, ff: 'Inter', w: 600,
                fill: pal.sub, align: 'right', ls: 5, up: true, alpha: tone === 'clair' ? 0.6 : 0.75,
            });

            const reelEnd = REEL_INTRO + items.length * REEL_PER_ITEM;

            /* ------------------------------------------------ outro CTA */
            if (t >= reelEnd) {
                const p = at(t, reelEnd, 0.7);
                const slide = (1 - easeOutExpo(p)) * 80;

                markerCv(ctx, 'PARLONS DE', {
                    x: 150, y: 470 + slide, fs: 118, w: 700, ls: -2, up: true,
                    reveal: easeInOut(at(t, reelEnd + 0.15, 0.5)), alpha: p,
                });
                txt(ctx, 'VOTRE PROJET.', {
                    x: 150, y: 610 + slide, fs: 118, w: 700, fill: pal.ink,
                    ls: -2, up: true, alpha: p,
                });

                const pInfo = at(t, reelEnd + 0.9, 0.6);
                if (pInfo > 0) {
                    ctx.fillStyle = C.yellow;
                    ctx.fillRect(150, 680, 160 * easeOutExpo(pInfo), 6);
                    txt(ctx, e.ag.phone, {
                        x: 150, y: 790, fs: 56, w: 700, fill: pal.ink, alpha: pInfo,
                    });
                    txt(ctx, `${e.ag.email}   ·   ${e.ag.site}`, {
                        x: 150, y: 856, fs: 30, ff: 'Inter', w: 400,
                        fill: pal.sub, alpha: pInfo * (tone === 'clair' ? 0.75 : 0.9),
                    });
                }
                return;
            }

            /* -------------------------------------------- fiche projet */
            const local = t - REEL_INTRO;
            const index = Math.min(items.length - 1, Math.floor(local / REEL_PER_ITEM));
            const item = items[index];
            const p = (local - index * REEL_PER_ITEM) / REEL_PER_ITEM;

            const entry = easeOutExpo(clamp01(p / 0.3));
            const exit = clamp01((p - 0.84) / 0.16);
            const alpha = Math.min(entry, 1 - exit);
            const dx = (1 - entry) * 220 - exit * 120;

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(dx, 0);

            // Média : visuel déposé, sinon tuile de marque
            const mx = 110, my = 250, mw = 940, mh = 620;
            if (item.img) {
                drawCover(ctx, item.img, mx, my, mw, mh, 24);
            } else {
                placeholderTile(ctx, mx, my, mw, mh, index, item, pal);
            }

            // Colonne de droite
            const cx = 1130;
            txt(ctx, String(index + 1).padStart(2, '0'), {
                x: cx, y: 350, fs: 150, w: 700, fill: C.yellow, ls: -4,
            });
            txt(ctx, `/ ${String(items.length).padStart(2, '0')}`, {
                x: cx + 190, y: 350, fs: 54, w: 700, fill: pal.sub,
                alpha: tone === 'clair' ? 0.45 : 0.6,
            });

            txtFit(ctx, item.title, {
                x: cx, y: 500, fs: 76, w: 700, fill: pal.ink, up: true, ls: -1.5, maxWidth: 680,
            });

            ctx.fillStyle = C.yellow;
            ctx.fillRect(cx, 550, 110 * entry, 6);

            txt(ctx, item.category || '', {
                x: cx, y: 640, fs: 34, ff: 'Inter', w: 600, fill: C.yellow, up: true, ls: 3,
            });
            const meta = [item.client, item.year].filter(Boolean).join('  ·  ');
            if (meta) {
                txtFit(ctx, meta, {
                    x: cx, y: 700, fs: 30, ff: 'Inter', w: 400, fill: pal.sub,
                    maxWidth: 680, alpha: tone === 'clair' ? 0.7 : 0.85,
                });
            }

            // Prestations du projet : elles arrivent une à une, en léger décalage
            (item.services || []).forEach((sv, i) => {
                const q = clamp01((p - 0.2 - i * 0.09) / 0.25);
                if (q <= 0) return;
                const y = 780 + i * 52;
                disc(ctx, cx + 8, y - 10, 7, C.yellow, q);
                txtFit(ctx, sv, {
                    x: cx + 34, y, fs: 27, ff: 'Inter', w: 600, fill: pal.ink,
                    maxWidth: 640, alpha: q * (tone === 'clair' ? 0.85 : 0.95),
                });
            });
            ctx.restore();

            /* ------------------------------------ barre de progression */
            ctx.fillStyle = pal.veil;
            ctx.fillRect(150, H - 90, W - 300, 4);
            ctx.fillStyle = C.yellow;
            ctx.fillRect(150, H - 90, (W - 300) * clamp01(local / (items.length * REEL_PER_ITEM)), 4);

            // Repères de chapitre
            items.forEach((_, i) => {
                const x = 150 + ((W - 300) / items.length) * i;
                disc(ctx, x, H - 88, i === index ? 9 : 5, i <= index ? C.yellow : pal.veil);
            });
        },
    });

    return [make('sombre'), make('clair')];
}

export const sceneById = (id) => SCENES.find((s) => s.id === id);

/* ------------------------------------------------------------- lecture */

/**
 * Boucle d'aperçu : dessine la séquence en continu dans un canvas visible.
 * Retourne un contrôleur { play, pause, stop, seek, playing }.
 */
export function createPlayer(scene, canvas, env, { scale = 1, onTime } = {}) {
    canvas.width = Math.round(scene.w * scale);
    canvas.height = Math.round(scene.h * scale);
    const ctx = canvas.getContext('2d');

    let raf = null;
    let start = 0;
    let paused = 0;

    const frame = (time) => {
        ctx.save();
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        scene.draw(ctx, time, env);
        ctx.restore();
        onTime?.(time);
    };

    const tick = () => {
        const elapsed = ((performance.now() - start) / 1000) % scene.duration;
        frame(elapsed);
        raf = requestAnimationFrame(tick);
    };

    const api = {
        get playing() { return raf !== null; },
        play() {
            if (raf !== null) return;
            start = performance.now() - paused * 1000;
            tick();
        },
        pause() {
            if (raf === null) return;
            paused = ((performance.now() - start) / 1000) % scene.duration;
            cancelAnimationFrame(raf);
            raf = null;
        },
        stop() {
            if (raf !== null) cancelAnimationFrame(raf);
            raf = null;
            paused = 0;
            frame(0);
        },
        seek(time) {
            paused = time;
            if (raf !== null) start = performance.now() - time * 1000;
            else frame(time);
        },
    };

    frame(scene.poster ?? 0);
    return api;
}

/* ------------------------------------------------------------- export */

const MIME_CANDIDATES = [
    { type: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4', label: 'MP4 (H.264)' },
    { type: 'video/mp4', ext: 'mp4', label: 'MP4' },
    { type: 'video/webm;codecs=vp9', ext: 'webm', label: 'WebM (VP9)' },
    { type: 'video/webm;codecs=vp8', ext: 'webm', label: 'WebM (VP8)' },
    { type: 'video/webm', ext: 'webm', label: 'WebM' },
];

/** Meilleur conteneur disponible dans ce navigateur. */
export function pickMime() {
    if (typeof MediaRecorder === 'undefined') return null;
    return MIME_CANDIDATES.find((m) => MediaRecorder.isTypeSupported(m.type)) || null;
}

/**
 * Enregistre une séquence en vidéo.
 * Capture en temps réel : une séquence de 5 s prend ~5 s à produire.
 */
export async function recordScene(scene, env, { scale = 1, fps, onProgress } = {}) {
    const mime = pickMime();
    if (!mime) throw new Error('Enregistrement vidéo non pris en charge par ce navigateur.');

    const rate = fps || scene.fps || 30;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(scene.w * scale);
    canvas.height = Math.round(scene.h * scale);
    const ctx = canvas.getContext('2d');

    const stream = canvas.captureStream(rate);
    const bitrate = Math.min(24_000_000, Math.round(canvas.width * canvas.height * rate * 0.14));
    const rec = new MediaRecorder(stream, { mimeType: mime.type, videoBitsPerSecond: bitrate });

    const chunks = [];
    rec.ondataavailable = (ev) => ev.data.size && chunks.push(ev.data);
    const finished = new Promise((resolve) => { rec.onstop = resolve; });

    // Première frame prête avant le démarrage de l'encodeur
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    scene.draw(ctx, 0, env);
    rec.start(200);

    const t0 = performance.now();
    await new Promise((resolve) => {
        const step = () => {
            const time = (performance.now() - t0) / 1000;
            ctx.setTransform(scale, 0, 0, scale, 0, 0);
            scene.draw(ctx, Math.min(time, scene.duration), env);
            onProgress?.(clamp01(time / scene.duration));
            if (time >= scene.duration) resolve();
            else requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });

    // Laisse l'encodeur écouler les dernières frames
    await new Promise((r) => setTimeout(r, 260));
    rec.stop();
    stream.getTracks().forEach((tr) => tr.stop());
    await finished;

    return {
        blob: new Blob(chunks, { type: mime.type }),
        filename: `impakt-studio_${scene.id}_${canvas.width}x${canvas.height}.${mime.ext}`,
        label: mime.label,
    };
}

/** Exporte une frame de la séquence en PNG (image d'affiche / miniature). */
export async function exportFrame(scene, env, { scale = 1, time = null } = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(scene.w * scale);
    canvas.height = Math.round(scene.h * scale);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    scene.draw(ctx, time ?? scene.poster ?? 0, env);

    const blob = await new Promise((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Export impossible'))), 'image/png'));

    return { blob, filename: `impakt-studio_${scene.id}_frame_${canvas.width}x${canvas.height}.png` };
}
