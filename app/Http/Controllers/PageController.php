<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequest;
use App\Mail\ContactConfirmationMail;
use App\Mail\ContactFormMail;
use App\Models\Client;
use App\Models\Contact;
use App\Models\Project;
use App\Models\Testimonial;
use App\Services\NewsletterService;
use App\Support\Agency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class PageController extends Controller
{
    public function home()
    {
        // 3 réalisations mises en avant depuis l'admin ; à défaut, les 3 projets publiés
        // les plus récents (même tri que le portfolio). Section masquée s'il n'y a aucun projet.
        $featured = Project::published()->featured()->orderBy('sort_order')->orderByDesc('id')->take(3)->get();
        $featuredIsSelection = $featured->isNotEmpty();
        if (! $featuredIsSelection) {
            $featured = Project::published()->orderBy('sort_order')->orderByDesc('id')->take(3)->get();
        }

        return view('pages.home', [
            'prestations'  => Agency::prestations(),
            'stats'        => Agency::stats(),
            'featured'     => $featured,
            'featuredIsSelection' => $featuredIsSelection,
            // Logos clients (bandeau masqué s'il n'y en a aucun)
            'clients'      => Client::published()->orderBy('sort_order')->orderByDesc('id')->get()->filter(fn ($c) => $c->logo),
            'testimonials' => Testimonial::published()->ordered()->get(),
        ]);
    }

    public function services()
    {
        return view('pages.services', [
            'prestations' => Agency::prestations(),
        ]);
    }

    /** Page détaillée d'une prestation : /services/{slug}. */
    public function serviceShow(string $slug)
    {
        $prestation = Agency::prestationPages()[$slug] ?? null;

        abort_if(! $prestation, 404);

        // Réalisations publiées des catégories liées à la prestation
        $projects = Project::published()
            ->whereIn('category', $prestation['categories'] ?? [])
            ->orderByDesc('featured')
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->take(3)
            ->get();

        $others = collect(Agency::prestations())->except($slug);

        return view('pages.service-show', compact('slug', 'prestation', 'projects', 'others'));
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
        return view('pages.about', [
            'stats'  => Agency::stats(),
            'team'   => config('agency.team', []),
            'offers' => config('agency.recruitment.offers', []),
        ]);
    }

    public function contact(Request $request)
    {
        // Pré-remplissage depuis un lien (ex. /contact?type=video ou ?sujet=Candidature spontanée)
        $type = (string) $request->query('type', '');
        $subject = trim(mb_substr((string) $request->query('sujet', ''), 0, 120));

        return view('pages.contact', [
            'preselectedType'  => array_key_exists($type, Contact::PROJECT_TYPES) ? $type : null,
            'prefilledMessage' => $subject !== '' ? 'Objet : '.$subject."\n\n" : '',
        ]);
    }

    public function submitContact(StoreContactRequest $request, NewsletterService $newsletter)
    {
        $validated = $request->validated();

        // 1. On enregistre TOUJOURS le lead en base (même si l'email échoue)
        $contact = Contact::create([
            'name'         => $validated['name'],
            'email'        => $validated['email'],
            'phone'        => $validated['phone'] ?? null,
            'company'      => $validated['company'] ?? null,
            'project_type' => $validated['project_type'],
            'budget'       => $validated['budget'] ?? null,
            'deadline'     => $validated['deadline'] ?? null,
            'message'      => $validated['message'],
            'newsletter'   => (bool) ($validated['newsletter'] ?? false),
            'ip_address'   => $request->ip(),
        ]);

        // 2. Newsletter si la case est cochée : e-mail de confirmation (double opt-in)
        if ($contact->newsletter) {
            $newsletter->request($contact->email, 'formulaire-contact');
        }

        // 3. Envoi immédiat des e-mails : une erreur d'envoi est journalisée sans bloquer la demande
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
