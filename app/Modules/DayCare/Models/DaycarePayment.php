<?php

namespace App\Modules\DayCare\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DaycarePayment extends Model
{
    use HasUuid;

    protected $fillable = ['admission_id', 'amount', 'payment_date', 'method', 'receipt_number', 'status'];

    protected function casts(): array
    {
        return ['payment_date' => 'date', 'amount' => 'decimal:2'];
    }

    public function admission(): BelongsTo
    {
        return $this->belongsTo(DaycareAdmission::class, 'admission_id');
    }
}
