<?php

namespace App\Modules\ECD\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EcdHealthRecord extends Model
{
    use HasUuid;

    protected $fillable = ['ecd_child_id', 'record_date', 'condition', 'treatment', 'referral', 'notes'];

    protected function casts(): array
    {
        return ['record_date' => 'date'];
    }

    public function child(): BelongsTo
    {
        return $this->belongsTo(EcdChild::class, 'ecd_child_id');
    }
}
