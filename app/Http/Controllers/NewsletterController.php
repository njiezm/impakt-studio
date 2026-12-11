<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreNewsletterRequest;
use App\Models\NewsletterSubscriber;
use App\Services\NewsletterService;

class NewsletterController extends Controller
{
    public function __construct(private NewsletterService $newsletter)
    {
    }

    public function subscribe(StoreNewsletterRequest $request)
    {
        $this->newsletter->request($request->validated()['email'], 'footer');

        // Même message dans tous les cas : on ne révèle pas si l'adresse est déjà inscrite.
        return back()->with(
            'newsletter_success',
            'Merci ! Pour finaliser votre inscription, cliquez sur le lien que nous venons de vous envoyer par e-mail.'
        );
    }

    public function confirm(NewsletterSubscriber $subscriber)
    {
        $this->newsletter->confirm($subscriber);

        return view('pages.newsletter-confirmed', compact('subscriber'));
    }

    public function unsubscribe(NewsletterSubscriber $subscriber)
    {
        $subscriber->update(['unsubscribed_at' => now()]);

        return view('pages.newsletter-unsubscribed', compact('subscriber'));
    }
}
