<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Services\ImageService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ClientController extends Controller
{
    public function __construct(private ImageService $images)
    {
    }

    public function index()
    {
        return view('admin.clients.index', [
            'clients' => Client::orderBy('sort_order')->orderByDesc('id')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'url'  => ['nullable', 'url', 'max:255'],
            // SVG refusé : un SVG peut contenir du script (risque XSS). PNG/JPG/WebP uniquement.
            'logo' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'mimetypes:image/jpeg,image/png,image/webp', 'max:2048'],
        ]);

        // Ré-encodage systématique en WebP (supprime au passage tout contenu parasite)
        $logoPath = $this->images->storeWebp($request->file('logo'), 'clients', 400, 85);

        Client::create([
            'name'       => $data['name'],
            'url'        => $data['url'] ?? null,
            'logo_path'  => $logoPath,
            'is_published' => true,
        ]);

        return redirect()->route('admin.clients.index')->with('success', 'Client ajouté.');
    }

    public function destroy(Client $client)
    {
        if ($client->logo_path) {
            Storage::disk('public')->delete($client->logo_path);
        }
        $client->delete();

        return redirect()->route('admin.clients.index')->with('success', 'Client supprimé.');
    }
}
