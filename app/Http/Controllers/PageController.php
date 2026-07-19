<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequest;
use App\Mail\ContactConfirmationMail;
use App\Mail\ContactFormMail;
use App\Models\Client;
use App\Models\Contact;
use App\Models\NewsletterSubscriber;
use App\Models\Project;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class PageController extends Controller
{
    public function home()
    {
        return view('pages.home');
    }

    public function services()
    {
        return view('pages.services');
    }

    public function portfolio()
    {
        return view('pages.portfolio', [
            'projects' => Project::published()->orderBy('sort_order')->orderByDesc('id')->get(),
            'clients'  => Client::published()->orderBy('sort_order')->orderByDesc('id')->get(),
        ]);
    }

    public function projectShow(string $slug)
    {
        $project = Project::published()->where('slug', $slug)->first();

        abort_if(! $project, 404);

        // Suggestions : autres projets publiés de la même catégorie
        $related = Project::published()
            ->where('category', $project->category)
            ->where('id', '!=', $project->id)
            ->take(3)
            ->get();

        return view('pages.project-show', compact('project', 'related'));
    }

    public function about()
    {
        return view('pages.about');
    }

    public function contact()
    {
        return view('pages.contact');
    }

    public function submitContact(StoreContactRequest $request)
    {
        $validated = $request->validated();

        // 1. On enregistre TOUJOURS le lead en base (même si l'email échoue)
        $contact = Contact::create([
            'name'         => $validated['name'],
            'email'        => $validated['email'],
            'phone'        => $validated['phone'] ?? null,
            'company'      => $validated['company'] ?? null,
            'project_type' => $validated['project_type'],
            'message'      => $validated['message'],
            'newsletter'   => (bool) ($validated['newsletter'] ?? false),
            'ip_address'   => $request->ip(),
        ]);

        // 2. Inscription newsletter si la case est cochée
        if ($contact->newsletter) {
            $subscriber = NewsletterSubscriber::firstOrCreate(
                ['email' => $contact->email],
                ['source' => 'formulaire-contact']
            );
            if ($subscriber->wasRecentlyCreated) {
                try {
                    Mail::to($subscriber->email)->send(new \App\Mail\NewsletterWelcomeMail($subscriber));
                } catch (\Throwable $e) {
                    Log::error('Envoi email newsletter échoué : '.$e->getMessage());
                }
            }
        }

        // 3. Envoi des emails (via SMTP configuré dans .env) — sans bloquer le lead
        try {
            Mail::to(config('agency.email'))->send(new ContactFormMail($contact));
            Mail::to($contact->email)->send(new ContactConfirmationMail($contact));
        } catch (\Throwable $e) {
            Log::error('Envoi email contact échoué : '.$e->getMessage());
        }

        return redirect()->route('contact')
            ->with('success', 'Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
    }

    // Pages légales
    public function mentionsLegales()
    {
        return view('pages.legal.mentions-legales');
    }

    public function confidentialite()
    {
        return view('pages.legal.confidentialite');
    }

    public function cgv()
    {
        return view('pages.legal.cgv');
    }
}
