<?php

namespace App\Modules\DayCare\Models;

use App\Models\Beneficiary;
use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class DaycareAdmission extends Model
{
    use HasUuid, SoftDeletes;

    protected $fillable = [
        'beneficiary_id', 'daycare_center_id', 'child_name', 'admission_date', 'status',
    ];

    protected function casts(): array
    {
        return ['admission_date' => 'date'];
    }

    public function center(): BelongsTo
    {
        return $this->belongsTo(DaycareCenter::class, 'daycare_center_id');
    }

    public function beneficiary(): BelongsTo
    {
        return $this->belongsTo(Beneficiary::class);
    }

    public function attendance(): HasMany
    {
        return $this->hasMany(DaycareAttendance::class, 'admission_id');
    }

    public function payments(): HasMany
    {
        return $this->hasMany(DaycarePayment::class, 'admission_id');
    }

    public function messages(): HasMany
    {
        return $this->hasMany(DaycareMessage::class, 'admission_id');
    }
}
