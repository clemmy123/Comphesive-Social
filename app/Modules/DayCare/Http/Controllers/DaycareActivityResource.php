<?php

namespace App\Modules\DayCare\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DaycareActivityResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'activity_date' => $this->activity_date?->format('Y-m-d'),
            'title' => $this->title,
            'description' => $this->description,
        ];
    }
}
