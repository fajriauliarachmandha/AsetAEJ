<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ScanController;
use App\Http\Controllers\Staf;
use Illuminate\Support\Facades\Route;

// Umum (tanpa login)
Route::get('/scan/{kode}', [ScanController::class, 'show'])->where('kode', '.+');

// Masuk dan keluar
Route::get('/', [AuthController::class, 'home']);
Route::get('/login', [AuthController::class, 'create'])->name('login');
Route::post('/login', [AuthController::class, 'store']);
Route::post('/logout', [AuthController::class, 'destroy']);

// Admin
Route::middleware('role:admin')->prefix('admin')->group(function () {
    Route::get('/dashboard', [Admin\DashboardController::class, 'index']);
    Route::get('/assets', [Admin\AssetController::class, 'index']);
    Route::get('/assets/{kode}', [Admin\AssetController::class, 'show'])->where('kode', '.+');
});

// Staf
Route::middleware('role:staf')->prefix('staf')->group(function () {
    Route::get('/assets', [Staf\AssetController::class, 'index']);
    Route::get('/assets/{kode}', [Staf\AssetController::class, 'show'])->where('kode', '.+');
});
