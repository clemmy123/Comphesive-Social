<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Beneficiary extends Model
{
    use HasUuid, SoftDeletes;

    protected $fillable = [
        'beneficiary_id', 'full_name', 'nida_number', 'birth_certificate',
        'date_of_birth', 'gender', 'phone', 'region_id', 'district_id',
        'ward_id', 'village_id', 'address', 'photo_path', 'disability',
    ];

    protected function casts(): array
    {
        return ['date_of_birth' => 'date'];
    }

    public function cases(): HasMany
    {
        return $this->hasMany(WelfareCase::class);
    }
}
