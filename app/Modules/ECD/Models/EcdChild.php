<?php

namespace App\Modules\ECD\Models;

use App\Models\Beneficiary;
use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class EcdChild extends Model
{
    use HasUuid, SoftDeletes;

    protected $fillable = [
        'beneficiary_id', 'ecd_center_id', 'registration_number',
        'full_name', 'date_of_birth', 'gender', 'admission_date', 'status',
    ];

    protected function casts(): array
    {
        return [
            'date_of_birth' => 'date',
            'admission_date' => 'date',
        ];
    }

    public function center(): BelongsTo
    {
        return $this->belongsTo(EcdCenter::class, 'ecd_center_id');
    }

    public function beneficiary(): BelongsTo
    {
        return $this->belongsTo(Beneficiary::class);
    }

    public function parents(): BelongsToMany
    {
        return $this->belongsToMany(EcdParent::class, 'ecd_child_parent', 'ecd_child_id', 'ecd_parent_id');
    }

    public function growthRecords(): HasMany
    {
        return $this->hasMany(EcdGrowthRecord::class, 'ecd_child_id');
    }

    public function attendanceRecords(): HasMany
    {
        return $this->hasMany(EcdAttendance::class, 'ecd_child_id');
    }

    public function healthRecords(): HasMany
    {
        return $this->hasMany(EcdHealthRecord::class, 'ecd_child_id');
    }
}
