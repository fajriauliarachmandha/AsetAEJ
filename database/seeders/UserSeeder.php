<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Pak Fuad',
            'email' => 'admin@aej.test',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'jabatan' => 'SPV General Affair',
        ]);

        User::create([
            'name' => 'Ahmad Rifai',
            'email' => 'staf@aej.test',
            'password' => Hash::make('password'),
            'role' => 'staf',
            'jabatan' => 'Staf General Affair',
        ]);
    }
}
