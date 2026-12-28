<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('assets', function (Blueprint $table) {
            $table->string('pemegang')->nullable();
            $table->string('pt_pemegang')->nullable();
            $table->string('pic')->nullable();
        });

        Schema::create('asset_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('asset_id')->constrained()->cascadeOnDelete();
            $table->string('dari')->nullable();
            $table->string('ke')->nullable();
            $table->string('pic')->nullable();   // PIC lama (khusus mesin)
            $table->date('tanggal');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('asset_histories');
        Schema::table('assets', function (Blueprint $table) {
            $table->dropColumn(['pemegang', 'pt_pemegang', 'pic']);
        });
    }
};
