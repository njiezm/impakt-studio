<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\NewsletterSubscriber;
use Symfony\Component\HttpFoundation\StreamedResponse;

class NewsletterController extends Controller
{
    public function index()
    {
        return view('admin.newsletter.index', [
            'subscribers' => NewsletterSubscriber::latest()->paginate(30),
        ]);
    }

    /** Marque un abonné comme désinscrit (sans supprimer sa ligne). */
    public function unsubscribe(NewsletterSubscriber $subscriber)
    {
        $subscriber->update(['unsubscribed_at' => now()]);

        return back()->with('success', $subscriber->email.' a été désinscrit(e).');
    }

    /** Réabonne un abonné précédemment désinscrit. */
    public function resubscribe(NewsletterSubscriber $subscriber)
    {
        // Réabonnement manuel par l'admin : on considère l'inscription comme confirmée
        $subscriber->update(['unsubscribed_at' => null, 'confirmed_at' => $subscriber->confirmed_at ?? now()]);

        return back()->with('success', $subscriber->email.' a été réabonné(e).');
    }

    public function destroy(NewsletterSubscriber $subscriber)
    {
        $subscriber->delete();

        return back()->with('success', 'Abonné supprimé.');
    }

    /**
     * Export CSV des abonnés ACTIFS (pour import dans votre outil d'emailing) :
     * les désinscrits et les inscriptions non confirmées sont exclus.
     */
    public function export(): StreamedResponse
    {
        $filename = 'newsletter-'.now()->format('Y-m-d').'.csv';

        return response()->streamDownload(function () {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, ['email', 'source', 'inscrit_le', 'confirme_le']);
            NewsletterSubscriber::active()->orderBy('created_at')->orderBy('id')->chunk(200, function ($rows) use ($handle) {
                foreach ($rows as $row) {
                    fputcsv($handle, [$row->email, $row->source, $row->created_at, $row->confirmed_at]);
                }
            });
            fclose($handle);
        }, $filename, ['Content-Type' => 'text/csv']);
    }
}
