<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreNewsletterRequest;
use App\Models\NewsletterSubscriber;

class NewsletterController extends Controller
{
    public function subscribe(StoreNewsletterRequest $request)
    {
        NewsletterSubscriber::firstOrCreate(
            ['email' => $request->validated()['email']],
            ['source' => 'footer']
        );

        return back()->with('newsletter_success', 'Merci ! Votre inscription à la newsletter est confirmée.');
    }
}
