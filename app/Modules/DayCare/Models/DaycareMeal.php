<?php

namespace App\Modules\DayCare\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DaycareMeal extends Model
{
    use HasUuid;

    protected $fillable = ['admission_id', 'meal_date', 'meal_type', 'menu', 'consumed'];

    protected function casts(): array
    {
        return ['meal_date' => 'date', 'consumed' => 'boolean'];
    }

    public function admission(): BelongsTo
    {
        return $this->belongsTo(DaycareAdmission::class, 'admission_id');
    }
}
