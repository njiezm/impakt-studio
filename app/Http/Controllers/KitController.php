<?php

namespace App\Http\Controllers;

class KitController extends Controller
{
    /**
     * Kit de communication : charte graphique + supports téléchargeables (PNG)
     * et séquences motion design exportables.
     */
    public function communication()
    {
        return view('pages.kit-communication', [
            'brand'  => config('brand'),
            'agency' => config('agency'),
        ]);
    }
}
