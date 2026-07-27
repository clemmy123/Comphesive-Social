<?php

namespace App\Modules\ECD\Models;

use App\Models\Beneficiary;
use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class EcdCenter extends Model
{
    use HasUuid;

    protected $fillable = ['institution_id', 'name', 'capacity', 'is_active'];
}
