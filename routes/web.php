<?php

use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Route;

/**
 * React SPA at site root — no more /spa/app/... 404s.
 * JS/CSS are static files under /spa/assets/*.
 */
$serveSpa = function () {
    $index = public_path('spa/index.html');

    if (! File::exists($index)) {
        return response(
            'Ustawi Karibu Yako frontend is not built yet.<br><br>'.
            'Run: <code>cd frontend && npm run build</code><br>'.
            'Then refresh this page.',
            503
        )->header('Content-Type', 'text/html; charset=UTF-8');
    }

    return response(File::get($index), 200)
        ->header('Content-Type', 'text/html; charset=UTF-8');
};

// Legacy bookmarks: /spa/app/... → /app/...
Route::get('/spa/{path}', function (string $path) {
    if (str_starts_with($path, 'assets/')) {
        abort(404);
    }

    return redirect('/'.ltrim($path, '/'));
})->where('path', '.*');

Route::get('/spa', fn () => redirect('/'));
Route::get('/spa/', fn () => redirect('/'));

Route::get('/', $serveSpa);

Route::fallback(function () use ($serveSpa) {
    if (request()->is('api/*') || request()->is('up') || request()->is('spa/assets/*')) {
        abort(404);
    }

    return $serveSpa();
});
