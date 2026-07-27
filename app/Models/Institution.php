<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;

class Institution extends Model
{
    use HasUuid;

    protected $fillable = [
        'name', 'type', 'region_id', 'district_id', 'ward_id',
        'address', 'phone', 'email', 'is_active',
    ];
}
