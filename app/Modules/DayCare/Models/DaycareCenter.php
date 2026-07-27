<?php

namespace App\Modules\DayCare\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;

class DaycareCenter extends Model
{
    use HasUuid;

    protected $fillable = ['institution_id', 'name', 'capacity', 'is_active'];
}
