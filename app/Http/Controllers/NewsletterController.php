<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreNewsletterRequest;
use App\Mail\NewsletterWelcomeMail;
use App\Models\NewsletterSubscriber;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class NewsletterController extends Controller
{
    public function subscribe(StoreNewsletterRequest $request)
    {
        $subscriber = NewsletterSubscriber::firstOrCreate(
            ['email' => $request->validated()['email']],
            ['source' => 'footer']
        );

        // Réactive un abonné qui s'était désinscrit
        if ($subscriber->unsubscribed_at) {
            $subscriber->update(['unsubscribed_at' => null]);
        }

        if ($subscriber->wasRecentlyCreated) {
            try {
                Mail::to($subscriber->email)->send(new NewsletterWelcomeMail($subscriber));
            } catch (\Throwable $e) {
                Log::error('Envoi email newsletter échoué : '.$e->getMessage());
            }
        }

        return back()->with('newsletter_success', 'Merci ! Votre inscription à la newsletter est confirmée.');
    }

    public function unsubscribe(NewsletterSubscriber $subscriber)
    {
        $subscriber->update(['unsubscribed_at' => now()]);

        return view('pages.newsletter-unsubscribed', compact('subscriber'));
    }
}
