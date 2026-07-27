<?php

namespace App\Modules\DayCare\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;

class DaycareActivity extends Model
{
    use HasUuid;

    protected $fillable = ['daycare_center_id', 'activity_date', 'title', 'description'];

    protected function casts(): array
    {
        return ['activity_date' => 'date'];
    }
}
