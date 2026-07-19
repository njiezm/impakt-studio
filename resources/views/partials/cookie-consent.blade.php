<style>
.cookie-consent {
    position: fixed;
    bottom: 24px;
    left: 24px;
    z-index: 9998;
    width: 340px;
    max-width: calc(100vw - 32px);
    background: rgba(20, 20, 22, 0.96);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 207, 28, 0.35);
    border-radius: 20px;
    padding: 22px;
    box-shadow: 0 18px 45px rgba(0, 0, 0, 0.55);
    text-align: center;
    animation: cookieSlideUp 0.5s ease;
}
@keyframes cookieSlideUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
}
.cookie-consent .cookie-icon { font-size: 2rem; line-height: 1; margin-bottom: 10px; }
.cookie-consent .cookie-text { color: #dcdcdc; font-size: 0.9rem; line-height: 1.55; margin-bottom: 18px; }
.cookie-consent .cookie-link { color: #ffcf1c; font-weight: 600; }
.cookie-consent .cookie-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    background: #ffcf1c;
    color: #000;
    border: 2px solid #ffcf1c;
    padding: 0.7rem 1.4rem;
    border-radius: 50px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.25s ease;
}
.cookie-consent .cookie-btn:hover { background: transparent; color: #ffcf1c; transform: translateY(-2px); }
@media (max-width: 575.98px) {
    .cookie-consent { left: 16px; right: 16px; bottom: 16px; width: auto; }
}
</style>

<div id="cookieConsent" class="cookie-consent" role="dialog" aria-live="polite" aria-label="Gestion des cookies" hidden>
    <div class="cookie-icon">🍪</div>
    <p class="cookie-text">
        Ce site utilise uniquement des cookies nécessaires à son bon fonctionnement.
        En poursuivant, vous acceptez notre
        <a href="{{ route('confidentialite') }}" class="cookie-link">politique de confidentialité</a>.
    </p>
    <button type="button" class="cookie-btn" onclick="acceptCookies()">
        <i class="bi bi-check2-circle me-1"></i> J'ai compris
    </button>
</div>

<script>
(function () {
    var key = 'impakt_cookie_consent';
    var banner = document.getElementById('cookieConsent');
    if (!banner) return;
    try {
        if (!localStorage.getItem(key)) banner.hidden = false;
    } catch (e) { banner.hidden = false; }
    window.acceptCookies = function () {
        try { localStorage.setItem(key, '1'); } catch (e) {}
        banner.hidden = true;
    };
})();
</script>
