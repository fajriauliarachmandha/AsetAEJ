<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        // 'id' ikut dikirim supaya React tahu pengguna mana yang diedit/dihapus
        $users = User::orderBy('id')->get(['id', 'name', 'email', 'role', 'jabatan']);

        return Inertia::render('Admin/Users/Index', ['users' => $users]);
    }

    public function store(Request $request)
    {
        $request->merge(['email' => strtolower(trim((string) $request->email))]);

        $data = $request->validate(
            [
                'name' => ['required', 'string', 'max:100'],
                'email' => ['required', 'email', 'max:100', 'unique:users,email'],
                'jabatan' => ['required', 'string', 'max:100'],
                'role' => ['required', 'in:admin,staf'],
                'password' => ['required', 'string', 'min:8'],
            ],
            $this->pesan()
        );

        User::create($data);

        return back()->with('success', "Pengguna {$data['name']} berhasil ditambahkan.");
    }

    public function update(Request $request, User $user)
    {
        $request->merge(['email' => strtolower(trim((string) $request->email))]);

        $data = $request->validate(
            [
                'name' => ['required', 'string', 'max:100'],
                // email boleh sama dengan emailnya sendiri, tapi tidak boleh sama dengan orang lain
                'email' => ['required', 'email', 'max:100', Rule::unique('users', 'email')->ignore($user->id)],
                'jabatan' => ['required', 'string', 'max:100'],
                'role' => ['required', 'in:admin,staf'],
                'password' => ['nullable', 'string', 'min:8'],
            ],
            $this->pesan()
        );

        // peran akun sendiri tidak boleh diubah
        if ($user->id === $request->user()->id) {
            unset($data['role']);
        }

        // kata sandi kosong = tidak diubah
        if (empty($data['password'])) {
            unset($data['password']);
        }

        $user->update($data);

        return back()->with('success', "Pengguna {$user->name} berhasil diperbarui.");
    }

    public function destroy(Request $request, User $user)
    {
        // tombol hapus tidak muncul untuk akun sendiri, ini pengaman kalau ada yang mencoba lewat cara lain
        abort_if($user->id === $request->user()->id, 403, 'Anda tidak bisa menghapus akun sendiri.');

        $user->delete();

        return back()->with('success', "Pengguna {$user->name} berhasil dihapus.");
    }

    // Pesan error dipakai di tambah dan edit, jadi ditulis satu kali
    private function pesan(): array
    {
        return [
            'name.required' => 'Nama wajib diisi.',
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'email.unique' => 'Email ini sudah terdaftar.',
            'jabatan.required' => 'Jabatan wajib diisi.',
            'role.in' => 'Peran tidak valid.',
            'password.required' => 'Kata sandi wajib diisi.',
            'password.min' => 'Kata sandi minimal 8 karakter.',
        ];
    }
}
