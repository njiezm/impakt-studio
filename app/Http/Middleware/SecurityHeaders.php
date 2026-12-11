<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * En-têtes de sécurité ajoutés à toutes les réponses web.
 *
 * Pas de Content-Security-Policy stricte : le site utilise des scripts et styles
 * en ligne (vidéo, curseur, compteurs…) qu'une CSP bloquerait.
 */
class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        // Ne pas révéler la version de PHP (en-tête ajouté par PHP lui-même)
        if (! headers_sent()) {
            header_remove('X-Powered-By');
        }

        $response = $next($request);

        $headers = $response->headers;
        $headers->remove('X-Powered-By');
        $headers->set('X-Frame-Options', 'SAMEORIGIN');
        $headers->set('X-Content-Type-Options', 'nosniff');
        $headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');

        // HSTS uniquement en production et en HTTPS (sinon le navigateur
        // mémoriserait une règle impossible à respecter en local).
        if (app()->isProduction() && $request->isSecure()) {
            $headers->set('Strict-Transport-Security', 'max-age=31536000');
        }

        return $response;
    }
}
