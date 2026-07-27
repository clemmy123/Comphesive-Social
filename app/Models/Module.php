<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;

class Module extends Model
{
    use HasUuid;

    protected $fillable = ['slug', 'name', 'description', 'is_active'];
}
