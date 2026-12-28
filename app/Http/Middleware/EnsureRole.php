<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureRole
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        $user = $request->user();

        // belum login
        if (! $user) {
            return redirect('/login');
        }

        // salah halaman: arahkan ke halaman milik rolenya
        if ($user->role !== $role) {
            return redirect($user->homePath());
        }

        return $next($request);
    }
}
