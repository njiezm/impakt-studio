<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Services\ImageService;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;

class ArticleController extends Controller
{
    public function __construct(private ImageService $images)
    {
    }

    public function index()
    {
        return view('admin.articles.index', [
            'articles' => Article::orderByRaw('published_at IS NULL DESC')->orderByDesc('published_at')->orderByDesc('id')->paginate(30),
        ]);
    }

    public function create()
    {
        return view('admin.articles.form', ['article' => new Article()]);
    }

    public function store(Request $request)
    {
        $data = $this->validateData($request);
        $data['slug'] = Article::uniqueSlug($request->input('slug') ?: $request->input('title'));

        if ($request->hasFile('image')) {
            $data['image_path'] = $this->images->storeWebp($request->file('image'), 'articles', 1600);
        }

        Article::create($data);

        return redirect()->route('admin.articles.index')->with('success', 'Article enregistré.');
    }

    public function edit(Article $article)
    {
        return view('admin.articles.form', compact('article'));
    }

    public function update(Request $request, Article $article)
    {
        $data = $this->validateData($request);
        $data['slug'] = Article::uniqueSlug($request->input('slug') ?: $request->input('title'), $article->id);

        if ($request->boolean('remove_image') && $article->image_path) {
            Storage::disk('public')->delete($article->image_path);
            $data['image_path'] = null;
        }

        if ($request->hasFile('image')) {
            if ($article->image_path) {
                Storage::disk('public')->delete($article->image_path);
            }
            $data['image_path'] = $this->images->storeWebp($request->file('image'), 'articles', 1600);
        }

        $article->update($data);

        return redirect()->route('admin.articles.index')->with('success', 'Article mis à jour.');
    }

    public function destroy(Article $article)
    {
        if ($article->image_path) {
            Storage::disk('public')->delete($article->image_path);
        }
        $article->delete();

        return redirect()->route('admin.articles.index')->with('success', 'Article supprimé.');
    }

    private function validateData(Request $request): array
    {
        $data = $request->validate([
            'title'        => ['required', 'string', 'max:255'],
            'slug'         => ['nullable', 'string', 'max:255', 'regex:/^[\pL\pN\s\-]+$/u'],
            'excerpt'      => ['nullable', 'string', 'max:300'],
            'content'      => ['required', 'string'],
            'image'        => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
            'published_at' => ['nullable', 'date'],
        ]);

        unset($data['image'], $data['slug']);

        // Date vide = brouillon (non visible sur le site)
        $data['published_at'] = $request->filled('published_at')
            ? Carbon::parse($request->input('published_at'), config('agency.timezone'))->utc()
            : null;

        return $data;
    }
}
