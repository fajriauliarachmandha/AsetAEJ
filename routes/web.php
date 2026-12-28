<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\AssetImportController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ScanController;
use App\Http\Controllers\Staf;
use Illuminate\Support\Facades\Route;

// ===== Umum (tanpa login) =====
Route::get('/scan/{kode}', [ScanController::class, 'show'])
    ->where('kode', '.+')                 // kode berisi "/", contoh AEJ/V0001
    ->middleware('throttle:60,1');        // maks. 60 kali per menit

// ===== Masuk dan keluar =====
Route::controller(AuthController::class)->group(function () {
    Route::get('/', 'home');
    Route::get('/login', 'create')->name('login');
    Route::post('/login', 'store')->middleware('throttle:10,1');
    Route::post('/logout', 'destroy');
});

// ===== Admin =====
Route::middleware('role:admin')->prefix('admin')->group(function () {
    Route::get('/dashboard', [Admin\DashboardController::class, 'index']);

    // Barang
    Route::post('/assets/import', [AssetImportController::class, 'store']);
    Route::controller(Admin\AssetController::class)->group(function () {
        Route::get('/assets', 'index');
        Route::get('/assets/{kode}', 'show')->where('kode', '.+');
        Route::delete('/assets/{kode}', 'destroy')->where('kode', '.+');
    });

    // Servis
    Route::delete('/services/{service}', [Admin\ServiceController::class, 'destroy']);

    // Pengguna
    Route::controller(Admin\UserController::class)->group(function () {
        Route::get('/users', 'index');
        Route::post('/users', 'store');
        Route::put('/users/{user}', 'update');
        Route::delete('/users/{user}', 'destroy');
    });
});

// ===== Staf =====
Route::middleware('role:staf')->prefix('staf')->group(function () {
    Route::get('/dashboard', [Staf\DashboardController::class, 'index']);

    // Barang
    Route::post('/assets/import', [AssetImportController::class, 'store']);
    Route::controller(Staf\AssetController::class)->group(function () {
        Route::get('/assets', 'index');
        Route::post('/assets', 'store');
        Route::get('/assets/{kode}', 'show')->where('kode', '.+');
        Route::put('/assets/{kode}', 'update')->where('kode', '.+');
    });

    // Servis
    Route::controller(Staf\ServiceController::class)->group(function () {
        Route::post('/assets/{asset}/services', 'store');
        Route::put('/services/{service}', 'update');
    });
});
