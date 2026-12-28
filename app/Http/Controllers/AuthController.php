<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthController extends Controller
{
    // Alamat "/": arahkan sesuai status login
    public function home(Request $request)
    {
        $user = $request->user();

        return redirect($user ? $user->homePath() : '/login');
    }

    public function create(Request $request)
    {
        // sudah login? langsung ke halamannya
        if ($request->user()) {
            return redirect($request->user()->homePath());
        }

        return Inertia::render('Auth/Login');
    }

    public function store(Request $request)
    {
        $data = $request->validate(
            [
                'email' => ['required', 'email'],
                'password' => ['required'],
            ],
            [
                'email.required' => 'Email wajib diisi.',
                'email.email' => 'Format email tidak valid.',
                'password.required' => 'Kata sandi wajib diisi.',
            ]
        );

        // Auth::attempt mencari user dengan email ini, lalu mencocokkan kata sandinya
        $berhasil = Auth::attempt([
            'email' => strtolower(trim($data['email'])),
            'password' => $data['password'],
        ]);

        if (! $berhasil) {
            return back()->withErrors(['email' => 'Email atau kata sandi salah.']);
        }

        $request->session()->regenerate();

        return redirect(Auth::user()->homePath());
    }

    public function destroy(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }
}
