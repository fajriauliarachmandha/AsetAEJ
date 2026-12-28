<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AssetHistory extends Model
{
    protected $fillable = ['asset_id', 'dari', 'ke', 'pic', 'tanggal'];

    protected $casts = ['tanggal' => 'date:Y-m-d'];

    public function asset()
    {
        return $this->belongsTo(Asset::class);
    }
}
