<?php

namespace App\Modules\ECD\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EcdGrowthRecord extends Model
{
    use HasUuid;

    protected $fillable = ['ecd_child_id', 'recorded_at', 'weight_kg', 'height_cm', 'muac_cm', 'notes'];

    protected function casts(): array
    {
        return ['recorded_at' => 'date'];
    }

    public function child(): BelongsTo
    {
        return $this->belongsTo(EcdChild::class, 'ecd_child_id');
    }
}
