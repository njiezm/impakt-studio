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
            'logo' => ['required', 'image', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ]);

        $logoPath = $request->file('logo')->getClientOriginalExtension() === 'svg'
            ? $request->file('logo')->store('clients', 'public')
            : $this->images->storeWebp($request->file('logo'), 'clients', 400, 85);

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
