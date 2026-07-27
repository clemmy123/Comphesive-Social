<?php

namespace App\Modules\DayCare\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DaycareMealResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'meal_date' => $this->meal_date?->format('Y-m-d'),
            'meal_type' => $this->meal_type,
            'menu' => $this->menu,
            'consumed' => (bool) $this->consumed,
        ];
    }
}
