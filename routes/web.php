<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\AssetImportController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ScanController;
use App\Http\Controllers\Staf;
use App\Models\ServiceRecord;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Umum (tanpa login)
Route::get('/scan/{kode}', [ScanController::class, 'show'])->where('kode', '.+');

// Masuk dan keluar
Route::get('/', [AuthController::class, 'home']);
Route::get('/login', [AuthController::class, 'create'])->name('login');
Route::post('/login', [AuthController::class, 'store']);
Route::post('/logout', [AuthController::class, 'destroy']);

$halamanRiwayat = fn () => Inertia::render('Riwayat/Index', [
    'histories' => ServiceRecord::query()
        ->join('assets', 'assets.id', '=', 'service_records.asset_id')
        ->orderByDesc('service_records.tanggal')
        ->orderByDesc('service_records.id')
        ->toBase()
        ->get([
            'service_records.id', 'service_records.tanggal',
            'service_records.keluhan', 'service_records.teknisi',
            'assets.kode_aset', 'assets.nama_barang',
        ])
        ->map(fn ($s) => [...(array) $s, 'tanggal' => substr($s->tanggal, 0, 10)]),
]);

Route::get('/admin/riwayat', $halamanRiwayat)->middleware('role:admin');
Route::get('/staf/riwayat', $halamanRiwayat)->middleware('role:staf');

// Admin
Route::middleware('role:admin')->prefix('admin')->group(function () {
    Route::get('/dashboard', [Admin\DashboardController::class, 'index']);
    Route::get('/assets', [Admin\AssetController::class, 'index']);
    Route::get('/assets/{kode}', [Admin\AssetController::class, 'show'])->where('kode', '.+');
    Route::delete('/assets/{kode}', [Admin\AssetController::class, 'destroy'])->where('kode', '.+');
    Route::get('/users', [Admin\UserController::class, 'index']);
    Route::post('/users', [Admin\UserController::class, 'store']);
    Route::put('/users/{user}', [Admin\UserController::class, 'update']);
    Route::delete('/users/{user}', [Admin\UserController::class, 'destroy']);
    Route::post('/assets/import', [AssetImportController::class, 'store']);
    Route::delete('/services/{service}', [Admin\ServiceController::class, 'destroy']);
});

// Staf
Route::middleware('role:staf')->prefix('staf')->group(function () {
    Route::get('/dashboard', [Staf\DashboardController::class, 'index']);
    Route::get('/assets', [Staf\AssetController::class, 'index']);
    Route::post('/assets', [Staf\AssetController::class, 'store']);
    Route::get('/assets/{kode}', [Staf\AssetController::class, 'show'])->where('kode', '.+');
    Route::put('/assets/{kode}', [Staf\AssetController::class, 'update'])->where('kode', '.+');
    Route::post('/assets/{asset}/services', [Staf\ServiceController::class, 'store']);
    Route::post('/assets/import', [AssetImportController::class, 'store']);
    Route::put('/services/{service}', [Staf\ServiceController::class, 'update']);
});
