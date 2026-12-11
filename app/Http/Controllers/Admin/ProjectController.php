<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Services\ImageService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    public function __construct(private ImageService $images)
    {
    }

    public function index()
    {
        return view('admin.projects.index', [
            'projects' => Project::orderBy('sort_order')->orderByDesc('id')->paginate(50),
        ]);
    }

    public function create()
    {
        return view('admin.projects.form', [
            'project' => new Project(['is_published' => true]),
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validateData($request);
        $data['slug'] = Project::uniqueSlug($request->input('slug') ?: $request->input('title'));
        $data['services'] = $this->parseServices($request);

        if ($request->hasFile('image')) {
            $data['image_path'] = $this->images->storeSquareWebp($request->file('image'), 'projects');
        }

        $data['gallery'] = $this->uploadGallery($request);

        Project::create($data);

        return redirect()->route('admin.projects.index')->with('success', 'Projet ajouté et publié dans les réalisations.');
    }

    public function edit(Project $project)
    {
        return view('admin.projects.form', compact('project'));
    }

    public function update(Request $request, Project $project)
    {
        $data = $this->validateData($request);
        $data['slug'] = Project::uniqueSlug($request->input('slug') ?: $request->input('title'), $project->id);
        $data['services'] = $this->parseServices($request);

        // Image principale
        if ($request->hasFile('image')) {
            if ($project->image_path) {
                Storage::disk('public')->delete($project->image_path);
            }
            $data['image_path'] = $this->images->storeSquareWebp($request->file('image'), 'projects');
        }

        // Galerie : on retire les images cochées, on garde le reste, on ajoute les nouvelles
        $gallery = collect($project->gallery ?? []);
        $toRemove = collect($request->input('remove_gallery', []));
        if ($toRemove->isNotEmpty()) {
            $toRemove->each(fn ($path) => Storage::disk('public')->delete($path));
            $gallery = $gallery->reject(fn ($path) => $toRemove->contains($path));
        }
        $data['gallery'] = $gallery->merge($this->uploadGallery($request))->values()->all();

        $project->update($data);

        return redirect()->route('admin.projects.index')->with('success', 'Projet mis à jour.');
    }

    public function destroy(Project $project)
    {
        if ($project->image_path) {
            Storage::disk('public')->delete($project->image_path);
        }
        collect($project->gallery ?? [])->each(fn ($path) => Storage::disk('public')->delete($path));
        $project->delete();

        return redirect()->route('admin.projects.index')->with('success', 'Projet supprimé.');
    }

    /** Réordonnancement (glisser-déposer). Reçoit un tableau d'IDs dans le nouvel ordre. */
    public function reorder(Request $request)
    {
        $ids = $request->validate(['ids' => ['required', 'array'], 'ids.*' => ['integer']])['ids'];

        foreach ($ids as $position => $id) {
            Project::where('id', $id)->update(['sort_order' => $position]);
        }

        return response()->json(['ok' => true]);
    }

    private function validateData(Request $request): array
    {
        $categories = implode(',', array_keys(Project::CATEGORIES));

        return $request->validate([
            'title'        => ['required', 'string', 'max:255'],
            'slug'         => ['nullable', 'string', 'max:255', 'regex:/^[\pL\pN\s\-]+$/u'],
            'category'     => ['required', "in:$categories"],
            'excerpt'      => ['nullable', 'string', 'max:255'],
            'client'       => ['nullable', 'string', 'max:255'],
            'year'         => ['nullable', 'string', 'max:20'],
            'description'  => ['nullable', 'string'],
            'result'       => ['nullable', 'string'],
            'image'        => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
            'gallery_files.*' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
            'is_published' => ['nullable', 'boolean'],
            'featured'     => ['nullable', 'boolean'],
            'sort_order'   => ['nullable', 'integer', 'min:0'],
        ]) + [
            'is_published' => $request->boolean('is_published'),
            'featured'     => $request->boolean('featured'),
            'sort_order'   => (int) $request->input('sort_order', 0),
        ];
    }

    /** Traite les fichiers de galerie uploadés -> tableau de chemins WebP. */
    private function uploadGallery(Request $request): array
    {
        if (! $request->hasFile('gallery_files')) {
            return [];
        }

        return collect($request->file('gallery_files'))
            ->filter()
            ->map(fn ($file) => $this->images->storeWebp($file, 'projects/gallery'))
            ->values()
            ->all();
    }

    /** Transforme le textarea "un service par ligne" en tableau. */
    private function parseServices(Request $request): array
    {
        return collect(preg_split('/\r\n|\r|\n/', (string) $request->input('services')))
            ->map(fn ($s) => trim($s))
            ->filter()
            ->values()
            ->all();
    }
}
