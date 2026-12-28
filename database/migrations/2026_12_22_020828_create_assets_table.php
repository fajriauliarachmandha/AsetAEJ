<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('assets', function (Blueprint $table) {
            $table->id();
            $table->string('kode_aset')->unique();   // AEJ/V0001
            $table->string('nama_barang');
            $table->string('kategori');
            $table->date('tanggal_perolehan')->nullable();
            $table->string('lokasi_awal')->nullable();
            $table->string('ruangan')->nullable();   // Lokasi Aktual
            $table->string('kondisi')->default('Belum diperiksa');
            $table->string('status_label')->default('Belum diperiksa');
            $table->string('masa_manfaat')->nullable();
            $table->text('catatan')->nullable();
            $table->string('foto')->nullable();
            $table->timestamps();   // created_at & updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('assets');
    }
};
