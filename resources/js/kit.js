/*
 |----------------------------------------------------------------------
 | Kit de communication — pilotage de l'interface /kit/communication
 |----------------------------------------------------------------------
 | Génère les cartes de supports, branche les exports PNG/SVG, initialise les
 | lecteurs de séquences motion design et leurs exports vidéo.
 */

import './kit/primitives.js';
import { TEMPLATES, defaults } from './kit/templates.js';
import {
    KIT, prepareAssets, buildSvg, exportPng, exportPdf, exportSvg, exportLabel,
    embeddedFontCss, invertInk, flatten, download,
} from './kit/render.js';
import { SCENES, showreelScenes, createPlayer, recordScene, exportFrame, pickMime } from './kit/motion.js';

const FAMILIES = { print: 'Imprimé', digital: 'Digital & réseaux', charte: 'Charte' };
const TONES = { sombre: 'Fond noir', clair: 'Fond blanc', jaune: 'Fond jaune' };
const FACTORS = [
    { v: 0.5, label: 'Aperçu (½)' },
    { v: 1, label: 'Taille réelle' },
    { v: 2, label: 'Haute déf. (×2)' },
];

const state = {
    assets: null,          // data-URI du logo (SVG + export)
    images: null,          // HTMLImageElement (canvas motion)
    content: {},           // contenus édités par gabarit
    guides: {},            // affichage des repères par gabarit
    filter: 'all',
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* -------------------------------------------------------------- notifications */

let toastTimer = null;

function toast(message, kind = 'info') {
    const el = $('#kitToast');
    if (!el) return;
    el.textContent = message;
    el.dataset.kind = kind;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 4200);
}

/* --------------------------------------------------------------- amorçage */

async function loadFonts() {
    const specs = [
        '600 32px "Fredoka"', '700 32px "Fredoka"',
        '400 32px "Space Grotesk"', '700 32px "Space Grotesk"',
        '400 32px "Inter"', '600 32px "Inter"',
        '700 32px "Caveat"',
    ];
    await Promise.all(specs.map((s) => document.fonts.load(s).catch(() => null)));
    await document.fonts.ready;
}

const toImage = (src, anonymous = false) =>
    new Promise((resolve, reject) => {
        const img = new Image();
        if (anonymous) img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`image illisible : ${src}`));
        img.src = src;
    });

/** Vérifie qu'une image peut être dessinée sans rendre le canvas inexportable. */
function canvasSafe(img) {
    try {
        const cv = document.createElement('canvas');
        cv.width = cv.height = 2;
        const ctx = cv.getContext('2d');
        ctx.drawImage(img, 0, 0, 2, 2);
        ctx.getImageData(0, 0, 1, 1);
        return true;
    } catch {
        return false;
    }
}

/**
 * Charge les visuels des réalisations pour le showreel.
 * Un visuel hébergé sur un autre domaine ne peut alimenter un canvas exportable
 * que si ce domaine autorise le CORS. On tente donc le chargement en mode
 * anonyme puis on vérifie que le canvas reste « propre » : au moindre refus, le
 * projet retombe sur sa tuile de marque au lieu de casser tous les exports.
 */
async function loadProjects(projects) {
    return Promise.all(projects.map(async (p) => {
        if (!p.image) return { ...p, img: null };
        try {
            const img = await toImage(p.image, !p.local);
            return { ...p, img: canvasSafe(img) ? img : null };
        } catch {
            return { ...p, img: null };
        }
    }));
}

/* --------------------------------------------------------- cartes supports */

function templateCard(tpl) {
    const card = document.createElement('article');
    card.className = 'kit-card';
    card.dataset.group = tpl.group;
    card.dataset.tone = tpl.tone;
    card.dataset.tpl = tpl.id;

    const fields = tpl.fields
        .map((f) => {
            const val = state.content[tpl.id][f.key];
            const multi = String(f.value).includes('\n') || String(f.value).length > 46;
            const input = multi
                ? `<textarea rows="${String(f.value).split('\n').length + 1}" data-field="${f.key}">${val}</textarea>`
                : `<input type="text" data-field="${f.key}" value="${String(val).replace(/"/g, '&quot;')}">`;
            return `<label class="kit-field"><span>${f.label}</span>${input}</label>`;
        })
        .join('');

    card.innerHTML = `
        <div class="kit-card__stage">
            <div class="kit-card__art" role="img" aria-label="Aperçu : ${tpl.name}"></div>
        </div>
        <div class="kit-card__body">
            <p class="kit-card__family">
                ${tpl.family} · ${FAMILIES[tpl.group] || ''}
                <span class="kit-tone" data-tone="${tpl.tone}">${TONES[tpl.tone] || ''}</span>
            </p>
            <h3 class="kit-card__title">${tpl.name}</h3>
            <p class="kit-card__dims">${tpl.dims}</p>
            <p class="kit-card__note">${tpl.note}</p>

            <div class="kit-card__row">
                <label class="kit-select">
                    <span class="visually-hidden">Résolution d’export</span>
                    <select data-role="factor">
                        ${FACTORS.map((f) => `<option value="${f.v}"${f.v === 1 ? ' selected' : ''}>${f.label}</option>`).join('')}
                    </select>
                </label>
                <output class="kit-card__size" data-role="size">${exportLabel(tpl, 1)}</output>
            </div>

            <div class="kit-card__actions">
                <button type="button" class="kit-btn kit-btn--solid" data-act="png">
                    <i class="bi bi-download" aria-hidden="true"></i> PNG
                </button>
                ${tpl.unit === 'mm' ? `
                    <button type="button" class="kit-btn" data-act="pdf">
                        <i class="bi bi-file-earmark-pdf" aria-hidden="true"></i> PDF
                    </button>` : ''}
                <button type="button" class="kit-btn" data-act="svg">
                    <i class="bi bi-vector-pen" aria-hidden="true"></i> SVG
                </button>
                <button type="button" class="kit-btn kit-btn--ghost" data-act="guides" aria-pressed="false">
                    <i class="bi bi-rulers" aria-hidden="true"></i> Repères
                </button>
            </div>

            <details class="kit-editor">
                <summary>Personnaliser les textes</summary>
                <div class="kit-editor__grid">${fields}</div>
                <button type="button" class="kit-btn kit-btn--ghost kit-btn--sm" data-act="reset">
                    <i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Réinitialiser
                </button>
            </details>

            <p class="kit-card__status" data-role="status" role="status"></p>
        </div>
    `;
    return card;
}

function paint(tpl, card) {
    const art = $('.kit-card__art', card);
    // Les attributs width/height donnent au SVG sa taille intrinsèque : le
    // navigateur peut alors le réduire « en contain » sans le déformer.
    art.innerHTML = buildSvg(tpl, state.content[tpl.id], state.assets, {
        withGuides: !!state.guides[tpl.id],
        width: tpl.w,
        height: tpl.h,
    });
}

function wireCard(tpl, card) {
    const status = $('[data-role="status"]', card);
    const factorSel = $('[data-role="factor"]', card);
    const sizeOut = $('[data-role="size"]', card);
    const factor = () => parseFloat(factorSel.value);

    const say = (msg, kind = '') => {
        status.textContent = msg;
        status.dataset.kind = kind;
    };

    factorSel.addEventListener('change', () => {
        sizeOut.textContent = exportLabel(tpl, factor());
    });

    // Édition des contenus : re-rendu immédiat de l'aperçu
    $$('[data-field]', card).forEach((input) => {
        input.addEventListener('input', () => {
            state.content[tpl.id][input.dataset.field] = input.value;
            paint(tpl, card);
        });
    });

    card.addEventListener('click', async (ev) => {
        const btn = ev.target.closest('[data-act]');
        if (!btn) return;
        const act = btn.dataset.act;

        if (act === 'guides') {
            state.guides[tpl.id] = !state.guides[tpl.id];
            btn.setAttribute('aria-pressed', String(!!state.guides[tpl.id]));
            btn.classList.toggle('is-on', !!state.guides[tpl.id]);
            paint(tpl, card);
            say(state.guides[tpl.id] ? 'Repères visibles à l’écran uniquement — ils ne sont jamais exportés.' : '');
            return;
        }

        if (act === 'reset') {
            state.content[tpl.id] = defaults(tpl);
            $$('[data-field]', card).forEach((i) => { i.value = state.content[tpl.id][i.dataset.field]; });
            paint(tpl, card);
            say('Contenus d’origine rétablis.');
            return;
        }

        btn.disabled = true;
        const previous = btn.innerHTML;
        btn.innerHTML = '<i class="bi bi-hourglass-split" aria-hidden="true"></i> …';

        try {
            if (act === 'png') {
                say('Rasterisation en cours…');
                const out = await exportPng(tpl, state.content[tpl.id], state.assets, factor());
                download(out.blob, out.filename);
                say(out.clamped
                    ? `Téléchargé en ${out.width} × ${out.height} px (bridé à la limite du navigateur).`
                    : `Téléchargé — ${out.width} × ${out.height} px.`, 'ok');
            } else if (act === 'pdf') {
                say('Génération du PDF au format fini…');
                const out = await exportPdf(tpl, state.content[tpl.id], state.assets, factor());
                download(out.blob, out.filename);
                say(`PDF téléchargé — ${tpl.w} × ${tpl.h} mm à ${out.dpi} DPI`
                    + ` (${(out.blob.size / 1048576).toFixed(1)} Mo)${out.clamped ? ', résolution bridée' : ''}.`, 'ok');
            } else if (act === 'svg') {
                const out = await exportSvg(tpl, state.content[tpl.id], state.assets);
                download(out.blob, out.filename);
                say('SVG vectoriel téléchargé (polices incorporées).', 'ok');
            }
        } catch (err) {
            say(`Échec de l’export : ${err.message}`, 'error');
            toast(`Export impossible : ${err.message}`, 'error');
        } finally {
            btn.disabled = false;
            btn.innerHTML = previous;
        }
    });
}

function buildTemplates() {
    const grid = $('#kitSupports');
    if (!grid) return;

    TEMPLATES.forEach((tpl) => {
        state.content[tpl.id] = defaults(tpl);
        const card = templateCard(tpl);
        grid.appendChild(card);
        paint(tpl, card);
        wireCard(tpl, card);
    });

    // Filtres : famille de support (imprimé/digital/charte) ou tonalité de fond
    $$('[data-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.filter = btn.dataset.filter;
            $$('[data-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
            $$('.kit-card', grid).forEach((c) => { c.hidden = !matchesFilter(c.dataset); });
            const shown = $$('.kit-card', grid).filter((c) => !c.hidden).length;
            const count = $('#kitCount');
            if (count) count.textContent = `${shown} support${shown > 1 ? 's' : ''} affiché${shown > 1 ? 's' : ''}`;
        });
    });

    const count = $('#kitCount');
    if (count) count.textContent = `${TEMPLATES.length} supports affichés`;
}

/** Un support passe le filtre s'il correspond à sa famille ou à sa tonalité. */
const matchesFilter = ({ group, tone }) =>
    state.filter === 'all' || group === state.filter || tone === state.filter;

/* --------------------------------------------------- séquences motion design */

function sceneCard(scene) {
    const card = document.createElement('article');
    card.className = 'kit-motion';
    card.dataset.scene = scene.id;
    card.innerHTML = `
        <div class="kit-motion__stage" style="aspect-ratio:${scene.w} / ${scene.h}">
            <canvas data-role="canvas" aria-label="Séquence : ${scene.name}"></canvas>
            <button type="button" class="kit-motion__play" data-act="toggle" aria-label="Lire la séquence">
                <i class="bi bi-play-fill" aria-hidden="true"></i>
            </button>
            <div class="kit-motion__bar"><span data-role="progress"></span></div>
        </div>
        <div class="kit-motion__body">
            <p class="kit-card__family">${scene.ratio} · ${scene.w} × ${scene.h} px · ${scene.duration.toFixed(1)} s</p>
            <h3 class="kit-card__title">${scene.name}</h3>
            <p class="kit-card__note">${scene.usage}</p>
            <div class="kit-card__actions">
                <button type="button" class="kit-btn kit-btn--solid" data-act="video">
                    <i class="bi bi-film" aria-hidden="true"></i> Vidéo
                </button>
                <button type="button" class="kit-btn" data-act="frame">
                    <i class="bi bi-image" aria-hidden="true"></i> Image d’affiche
                </button>
            </div>
            <p class="kit-card__status" data-role="status" role="status"></p>
        </div>
    `;
    return card;
}

function wireScene(scene, card, env) {
    const canvas = $('[data-role="canvas"]', card);
    const progress = $('[data-role="progress"]', card);
    const status = $('[data-role="status"]', card);
    const playBtn = $('[data-act="toggle"]', card);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Aperçu réduit : évite 4 canvas pleine résolution en simultané
    const scale = Math.min(1, 640 / Math.max(scene.w, scene.h));
    const player = createPlayer(scene, canvas, env, {
        scale,
        onTime: (t) => { progress.style.width = `${(t / scene.duration) * 100}%`; },
    });

    const setIcon = () => {
        playBtn.innerHTML = player.playing
            ? '<i class="bi bi-pause-fill" aria-hidden="true"></i>'
            : '<i class="bi bi-play-fill" aria-hidden="true"></i>';
        playBtn.setAttribute('aria-label', player.playing ? 'Mettre en pause' : 'Lire la séquence');
        card.classList.toggle('is-playing', player.playing);
    };

    const say = (msg, kind = '') => { status.textContent = msg; status.dataset.kind = kind; };

    card.addEventListener('click', async (ev) => {
        const btn = ev.target.closest('[data-act]');
        if (!btn) return;

        if (btn.dataset.act === 'toggle') {
            player.playing ? player.pause() : player.play();
            setIcon();
            return;
        }

        const previous = btn.innerHTML;
        btn.disabled = true;

        try {
            if (btn.dataset.act === 'frame') {
                btn.innerHTML = '<i class="bi bi-hourglass-split" aria-hidden="true"></i> …';
                const out = await exportFrame(scene, env, { scale: 1 });
                download(out.blob, out.filename);
                say(`Image d’affiche téléchargée — ${scene.w} × ${scene.h} px.`, 'ok');
            } else if (btn.dataset.act === 'video') {
                const mime = pickMime();
                if (!mime) throw new Error('ce navigateur ne sait pas enregistrer de vidéo (essayez Chrome ou Edge)');

                player.pause();
                setIcon();
                say(`Enregistrement ${mime.label} en temps réel — ${scene.duration.toFixed(1)} s…`);

                const out = await recordScene(scene, env, {
                    scale: 1,
                    onProgress: (p) => {
                        btn.innerHTML = `<i class="bi bi-record-circle" aria-hidden="true"></i> ${Math.round(p * 100)} %`;
                    },
                });
                download(out.blob, out.filename);
                say(`${out.label} téléchargé — ${(out.blob.size / 1048576).toFixed(1)} Mo.`, 'ok');
            }
        } catch (err) {
            say(`Échec : ${err.message}`, 'error');
            toast(`Export vidéo impossible : ${err.message}`, 'error');
        } finally {
            btn.disabled = false;
            btn.innerHTML = previous;
        }
    });

    // Lecture au survol sur pointeur fin, sauf préférence de mouvement réduit
    if (!reduced && window.matchMedia('(pointer: fine)').matches) {
        card.addEventListener('mouseenter', () => { player.play(); setIcon(); });
        card.addEventListener('mouseleave', () => { player.pause(); setIcon(); });
    }

    // Ne pas laisser tourner une séquence hors écran
    new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (!e.isIntersecting && player.playing) { player.pause(); setIcon(); } });
    }, { threshold: 0.15 }).observe(card);
}

function buildScenes(env, scenes) {
    const grid = $('#kitMotion');
    if (!grid) return;

    const mime = pickMime();
    const info = $('#kitMotionSupport');
    if (info) {
        const parts = [];
        parts.push(mime
            ? `Export vidéo disponible dans ce navigateur : ${mime.label}. L’enregistrement se fait en temps réel.`
            : 'Ce navigateur ne prend pas en charge l’enregistrement vidéo. Les séquences restent lisibles et exportables en image.');

        const projects = env.projects || [];
        if (projects.length) {
            const usable = projects.filter((p) => p.img).length;
            parts.push(`Showreel construit depuis ${projects.length} réalisation${projects.length > 1 ? 's' : ''} publiée${projects.length > 1 ? 's' : ''}`
                + (usable === projects.length
                    ? ' avec leurs visuels.'
                    : ` — ${usable}/${projects.length} visuel${usable > 1 ? 's' : ''} exploitable${usable > 1 ? 's' : ''}. Les autres reçoivent une tuile de marque : déposez les images dans l’admin pour les voir apparaître.`));
        }

        info.textContent = parts.join(' ');
        info.dataset.kind = mime ? 'ok' : 'warn';
    }

    scenes.forEach((scene) => {
        const card = sceneCard(scene);
        grid.appendChild(card);
        wireScene(scene, card, env);
    });
}

/* ------------------------------------------------------- déclinaisons logo */

async function buildLogoPack() {
    const grid = $('#kitLogoPack');
    if (!grid) return;

    const variants = [
        { id: 'principal', name: 'Version principale', desc: 'Fond blanc ou clair.', bg: '#ffffff', src: state.assets.logo },
        { id: 'fond-sombre', name: 'Version fond sombre', desc: 'Encre passée en blanc, jaune conservé.', bg: '#0a0a0a', src: state.assets.logoWhite },
        { id: 'monochrome-noir', name: 'Monochrome noir', desc: 'Gravure, tampon, fax, fond jaune.', bg: '#FFCF1C', src: await flatten(state.assets.logo, '#0A0A0A') },
        { id: 'monochrome-blanc', name: 'Monochrome blanc', desc: 'Marquage textile, sérigraphie 1 couleur.', bg: '#1a1a1a', src: await flatten(state.assets.logo, '#FFFFFF') },
    ];

    variants.forEach((v) => {
        const el = document.createElement('figure');
        el.className = 'kit-logo';
        el.innerHTML = `
            <div class="kit-logo__stage" style="background:${v.bg}">
                <img src="${v.src}" alt="Logo IMPAKT STUDIO — ${v.name}">
            </div>
            <figcaption>
                <strong>${v.name}</strong>
                <span>${v.desc}</span>
                <button type="button" class="kit-btn kit-btn--sm" data-dl="${v.id}">
                    <i class="bi bi-download" aria-hidden="true"></i> PNG 500 px
                </button>
            </figcaption>
        `;
        $('[data-dl]', el).addEventListener('click', async () => {
            const blob = await (await fetch(v.src)).blob();
            download(blob, `impakt-studio_logo_${v.id}.png`);
            toast(`Logo « ${v.name} » téléchargé.`, 'ok');
        });
        grid.appendChild(el);
    });
}

/* ---------------------------------------------------------- copie couleurs */

function wireSwatches() {
    $$('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.dataset.copy;
            try {
                await navigator.clipboard.writeText(value);
                toast(`${value} copié dans le presse-papiers.`, 'ok');
            } catch {
                toast(`Copie refusée par le navigateur — valeur : ${value}`, 'warn');
            }
        });
    });
}

/* ------------------------------------------------------- export groupé */

function wireBatch() {
    $$('[data-batch]').forEach((btn) => {
        const format = btn.dataset.batch; // 'png' ou 'pdf'

        btn.addEventListener('click', async () => {
            const queue = TEMPLATES
                .filter((t) => matchesFilter(t))
                .filter((t) => format !== 'pdf' || t.unit === 'mm');

            if (!queue.length) {
                toast('Aucun support imprimé dans la sélection courante.', 'warn');
                return;
            }

            btn.disabled = true;
            const label = btn.innerHTML;

            try {
                for (let i = 0; i < queue.length; i++) {
                    const tpl = queue[i];
                    btn.innerHTML = `<i class="bi bi-hourglass-split" aria-hidden="true"></i> ${i + 1}/${queue.length} — ${tpl.name}`;
                    const out = format === 'pdf'
                        ? await exportPdf(tpl, state.content[tpl.id], state.assets, 1)
                        : await exportPng(tpl, state.content[tpl.id], state.assets, 1);
                    download(out.blob, out.filename);
                    // Laisse le navigateur écouler les téléchargements successifs
                    await new Promise((r) => setTimeout(r, 700));
                }
                toast(`${queue.length} supports exportés en ${format.toUpperCase()}.`, 'ok');
            } catch (err) {
                toast(`Export groupé interrompu : ${err.message}`, 'error');
            } finally {
                btn.disabled = false;
                btn.innerHTML = label;
            }
        });
    });
}

/* ------------------------------------------------------------------ init */

async function init() {
    const loader = $('#kitLoader');
    try {
        await loadFonts();
        await embeddedFontCss();

        state.assets = await prepareAssets();
        state.images = {
            logo: await toImage(state.assets.logo),
            logoWhite: await toImage(state.assets.logoWhite),
        };

        const projects = await loadProjects(KIT.projects || []);
        const env = { ...state.images, ag: KIT.agency || {}, projects };

        buildTemplates();
        buildScenes(env, [...SCENES, ...showreelScenes(projects)]);
        await buildLogoPack();
        wireSwatches();
        wireBatch();

        loader?.remove();
    } catch (err) {
        if (loader) {
            loader.innerHTML = `<p class="kit-card__status" data-kind="error">
                Le kit n’a pas pu être chargé : ${err.message}
            </p>`;
        }
        console.error('[kit] initialisation impossible', err);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
