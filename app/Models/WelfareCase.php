<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class WelfareCase extends Model
{
    use HasUuid, SoftDeletes;

    protected $table = 'welfare_cases';

    protected $fillable = [
        'case_number', 'beneficiary_id', 'module_slug', 'institution_id',
        'status', 'priority', 'opened_at', 'closed_at', 'summary',
    ];

    protected function casts(): array
    {
        return [
            'opened_at' => 'datetime',
            'closed_at' => 'datetime',
        ];
    }

    public function beneficiary(): BelongsTo
    {
        return $this->belongsTo(Beneficiary::class);
    }
}
