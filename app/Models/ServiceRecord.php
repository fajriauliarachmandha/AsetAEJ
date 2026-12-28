<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServiceRecord extends Model
{
    protected $fillable = [
        'asset_id',
        'tanggal',
        'keluhan',
        'teknisi',
    ];

    protected $casts = [
        'tanggal' => 'date:Y-m-d',
    ];

    // Kebalikan dari serviceRecords(): 1 riwayat servis milik 1 barang
    public function asset()
    {
        return $this->belongsTo(Asset::class);
    }
}
