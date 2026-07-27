<?php

namespace App\Modules\DayCare\Models;

use App\Models\User;
use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DaycareMessage extends Model
{
    use HasUuid;

    protected $fillable = ['admission_id', 'sender_id', 'message', 'read_at'];

    protected function casts(): array
    {
        return ['read_at' => 'datetime'];
    }

    public function admission(): BelongsTo
    {
        return $this->belongsTo(DaycareAdmission::class, 'admission_id');
    }

    public function sender(): BelongsTo
    {
        return $this->belongsTo(User::class, 'sender_id');
    }
}
