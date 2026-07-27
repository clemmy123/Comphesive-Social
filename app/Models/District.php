<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class District extends Model
{
    use HasUuid;

    protected $fillable = ['region_id', 'name', 'code', 'is_active'];

    public function region(): BelongsTo
    {
        return $this->belongsTo(Region::class);
    }
}
