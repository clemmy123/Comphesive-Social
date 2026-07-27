<?php

namespace App\Modules\ECD\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class EcdStaff extends Model
{
    use HasUuid, SoftDeletes;

    protected $table = 'ecd_staff';

    protected $fillable = [
        'ecd_center_id', 'full_name', 'role', 'phone', 'email', 'start_date', 'is_active',
    ];

    protected function casts(): array
    {
        return ['start_date' => 'date', 'is_active' => 'boolean'];
    }

    public function center(): BelongsTo
    {
        return $this->belongsTo(EcdCenter::class, 'ecd_center_id');
    }
}
