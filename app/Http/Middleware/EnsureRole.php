<?php

namespace App\Http\Middleware;

use App\Support\DummyData;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureRole
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        $user = $request->session()->get('user');

        // belum login
        if (! $user) {
            return redirect('/login');
        }

        // salah halaman: arahkan ke halaman milik rolenya
        if ($user['role'] !== $role) {
            return redirect(DummyData::homeFor($user['role']));
        }

        return $next($request);
    }
}
