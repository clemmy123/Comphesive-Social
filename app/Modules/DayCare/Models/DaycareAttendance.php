<?php

namespace App\Modules\DayCare\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DaycareAttendance extends Model
{
    use HasUuid;

    protected $table = 'daycare_attendance';

    protected $fillable = ['admission_id', 'date', 'check_in', 'check_out', 'status'];

    protected function casts(): array
    {
        return ['date' => 'date'];
    }

    public function admission(): BelongsTo
    {
        return $this->belongsTo(DaycareAdmission::class, 'admission_id');
    }
}
