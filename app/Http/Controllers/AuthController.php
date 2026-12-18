<?php

namespace App\Http\Controllers;

use App\Support\DummyData;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AuthController extends Controller
{
    // Alamat "/": arahkan sesuai status login
    public function home(Request $request)
    {
        $user = $request->session()->get('user');

        return redirect($user ? DummyData::homeFor($user['role']) : '/login');
    }

    public function create(Request $request)
    {
        // sudah login? langsung ke halamannya
        $user = $request->session()->get('user');

        if ($user) {
            return redirect(DummyData::homeFor($user['role']));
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

        $user = DummyData::attempt($data['email'], $data['password']);

        if (! $user) {
            return back()->withErrors(['email' => 'Email atau kata sandi salah.']);
        }

        $request->session()->regenerate();
        $request->session()->put('user', $user);

        return redirect(DummyData::homeFor($user['role']));
    }

    public function destroy(Request $request)
    {
        $request->session()->forget('user');
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }
}
