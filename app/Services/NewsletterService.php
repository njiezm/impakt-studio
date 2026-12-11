<?php

namespace App\Services;

use App\Mail\NewsletterConfirmMail;
use App\Mail\NewsletterWelcomeMail;
use App\Models\NewsletterSubscriber;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

/**
 * Inscriptions newsletter avec double opt-in :
 * 1. l'adresse est enregistrée « en attente » et reçoit un lien de confirmation signé ;
 * 2. l'inscription devient active au clic (confirmed_at), puis l'e-mail de bienvenue part.
 */
class NewsletterService
{
    /** Enregistre une demande d'inscription et envoie l'e-mail de confirmation si besoin. */
    public function request(string $email, string $source): NewsletterSubscriber
    {
        $subscriber = NewsletterSubscriber::firstOrCreate(
            ['email' => mb_strtolower(trim($email))],
            ['source' => $source]
        );

        // Déjà abonné et actif : rien à faire (aucun e-mail inutile).
        if ($subscriber->is_active) {
            return $subscriber;
        }

        // Nouvelle inscription, inscription non confirmée ou ancien désinscrit :
        // on (re)demande une confirmation explicite.
        try {
            Mail::to($subscriber->email)->send(new NewsletterConfirmMail($subscriber));
        } catch (\Throwable $e) {
            Log::error('Envoi e-mail de confirmation newsletter échoué : '.$e->getMessage());
        }

        return $subscriber;
    }

    /** Active l'inscription après clic sur le lien de confirmation. */
    public function confirm(NewsletterSubscriber $subscriber): void
    {
        if ($subscriber->is_active) {
            return;
        }

        $subscriber->update([
            'confirmed_at'    => now(),
            'unsubscribed_at' => null,
        ]);

        try {
            Mail::to($subscriber->email)->send(new NewsletterWelcomeMail($subscriber));
        } catch (\Throwable $e) {
            Log::error('Envoi e-mail de bienvenue newsletter échoué : '.$e->getMessage());
        }
    }
}
