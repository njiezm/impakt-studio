<?php

namespace App\Http\Controllers;

use App\Models\Article;

class ArticleController extends Controller
{
    public function index()
    {
        return view('pages.articles.index', [
            'articles' => Article::published()->orderByDesc('published_at')->paginate(9),
        ]);
    }

    public function show(string $slug)
    {
        $article = Article::published()->where('slug', $slug)->first();

        abort_if(! $article, 404);

        $others = Article::published()
            ->where('id', '!=', $article->id)
            ->orderByDesc('published_at')
            ->take(3)
            ->get();

        return view('pages.articles.show', compact('article', 'others'));
    }
}
