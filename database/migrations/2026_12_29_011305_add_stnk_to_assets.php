<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('assets', function (Blueprint $table) {
            $table->string('no_polisi')->nullable();
            $table->date('jatuh_tempo_pajak')->nullable();
            $table->date('masa_stnk')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('assets', function (Blueprint $table) {
            $table->dropColumn(['no_polisi', 'jatuh_tempo_pajak', 'masa_stnk']);
        });
    }
};
