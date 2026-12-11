<?php

namespace App\Mail;

use App\Models\NewsletterSubscriber;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\URL;

/** E-mail de confirmation d'inscription (double opt-in). */
class NewsletterConfirmMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public NewsletterSubscriber $subscriber)
    {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Confirmez votre inscription à la newsletter '.config('agency.name'),
        );
    }

    public function content(): Content
    {
        // Lien signé, valable 7 jours
        $confirmUrl = URL::temporarySignedRoute(
            'newsletter.confirm',
            now()->addDays(7),
            ['subscriber' => $this->subscriber->id]
        );

        return new Content(
            markdown: 'emails.newsletter-confirm',
            with: ['confirmUrl' => $confirmUrl],
        );
    }
}
