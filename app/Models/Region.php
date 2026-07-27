<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Region extends Model
{
    use HasUuid;

    protected $fillable = ['name', 'code', 'is_active'];

    public function districts(): HasMany
    {
        return $this->hasMany(District::class);
    }
}
