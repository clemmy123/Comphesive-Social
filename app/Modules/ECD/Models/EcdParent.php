<?php

namespace App\Modules\ECD\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class EcdParent extends Model
{
    use HasUuid;

    protected $fillable = ['full_name', 'phone', 'relationship', 'nida_number', 'address'];

    public function children(): BelongsToMany
    {
        return $this->belongsToMany(EcdChild::class, 'ecd_child_parent', 'ecd_parent_id', 'ecd_child_id');
    }
}
