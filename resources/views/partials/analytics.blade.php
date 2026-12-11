{{--
    Mesure d'audience SANS cookies, chargée uniquement si une variable du .env est remplie
    (voir config/agency.php > analytics). Sinon : rien n'est chargé.
--}}
@php($analytics = config('agency.analytics'))
@if(!empty($analytics['plausible_domain']))
    <script defer data-domain="{{ $analytics['plausible_domain'] }}" src="{{ $analytics['plausible_script'] }}"></script>
@elseif(!empty($analytics['matomo_url']) && !empty($analytics['matomo_site_id']))
    <script>
        var _paq = window._paq = window._paq || [];
        _paq.push(['disableCookies']); // aucun cookie déposé
        _paq.push(['trackPageView']);
        _paq.push(['enableLinkTracking']);
        (function () {
            var u = @json(rtrim($analytics['matomo_url'], '/').'/');
            _paq.push(['setTrackerUrl', u + 'matomo.php']);
            _paq.push(['setSiteId', @json((string) $analytics['matomo_site_id'])]);
            var d = document, g = d.createElement('script'), s = d.getElementsByTagName('script')[0];
            g.async = true; g.src = u + 'matomo.js'; s.parentNode.insertBefore(g, s);
        })();
    </script>
@endif
