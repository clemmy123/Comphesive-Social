<?php

namespace App\Modules\ECD\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EcdAttendance extends Model
{
    use HasUuid;

    protected $table = 'ecd_attendance';

    protected $fillable = ['ecd_child_id', 'date', 'status', 'recorded_by'];

    protected function casts(): array
    {
        return ['date' => 'date'];
    }

    public function child(): BelongsTo
    {
        return $this->belongsTo(EcdChild::class, 'ecd_child_id');
    }
}
