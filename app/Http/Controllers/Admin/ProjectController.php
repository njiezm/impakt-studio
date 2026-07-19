<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    public function index()
    {
        return view('admin.projects.index', [
            'projects' => Project::orderBy('sort_order')->orderByDesc('id')->paginate(20),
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
        $data['image_path'] = $this->handleImage($request);
        $data['services'] = $this->parseServices($request);

        Project::create($data);

        return redirect()->route('admin.projects.index')->with('success', 'Projet ajouté et publié dans les réalisations.');
    }

    public function edit(Project $project)
    {
        return view('admin.projects.form', compact('project'));
    }

    public function update(Request $request, Project $project)
    {
        $data = $this->validateData($request, $project->id);
        $data['services'] = $this->parseServices($request);

        if ($request->hasFile('image')) {
            if ($project->image_path) {
                Storage::disk('public')->delete($project->image_path);
            }
            $data['image_path'] = $this->handleImage($request);
        }

        $project->update($data);

        return redirect()->route('admin.projects.index')->with('success', 'Projet mis à jour.');
    }

    public function destroy(Project $project)
    {
        if ($project->image_path) {
            Storage::disk('public')->delete($project->image_path);
        }
        $project->delete();

        return redirect()->route('admin.projects.index')->with('success', 'Projet supprimé.');
    }

    private function validateData(Request $request, ?int $ignoreId = null): array
    {
        $categories = implode(',', array_keys(Project::CATEGORIES));

        return $request->validate([
            'title'        => ['required', 'string', 'max:255'],
            'category'     => ['required', "in:$categories"],
            'excerpt'      => ['nullable', 'string', 'max:255'],
            'client'       => ['nullable', 'string', 'max:255'],
            'year'         => ['nullable', 'string', 'max:20'],
            'description'  => ['nullable', 'string'],
            'result'       => ['nullable', 'string'],
            'image'        => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'is_published' => ['nullable', 'boolean'],
            'sort_order'   => ['nullable', 'integer', 'min:0'],
        ]) + [
            'is_published' => $request->boolean('is_published'),
            'sort_order'   => (int) $request->input('sort_order', 0),
        ];
    }

    private function handleImage(Request $request): ?string
    {
        if ($request->hasFile('image')) {
            return $request->file('image')->store('projects', 'public');
        }

        return null;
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
