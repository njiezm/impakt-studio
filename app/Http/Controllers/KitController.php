<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Support\Facades\Storage;

class KitController extends Controller
{
    /**
     * Kit de communication : charte graphique + supports téléchargeables (PNG,
     * PDF, SVG) et séquences motion design exportables.
     */
    public function communication()
    {
        return view('pages.kit-communication', [
            'brand'    => config('brand'),
            'agency'   => config('agency'),
            'projects' => $this->showreelProjects(),
        ]);
    }

    /**
     * Réalisations publiées, mises en forme pour le showreel animé.
     *
     * `local` distingue un visuel réellement déposé d'un placeholder externe :
     * une image d'un autre domaine « contamine » le canvas et empêche tout
     * export, le rendu JS s'en sert donc pour choisir son mode de repli.
     */
    private function showreelProjects(): array
    {
        return Project::published()
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->take(8)
            ->get()
            ->map(fn (Project $p) => [
                'title'    => $p->title,
                'category' => $p->category_label,
                'client'   => $p->client,
                'year'     => $p->year,
                'services' => array_slice($p->services ?? [], 0, 3),
                'image'    => $p->image,
                'local'    => (bool) ($p->image_path && Storage::disk('public')->exists($p->image_path)),
            ])
            ->all();
    }
}
