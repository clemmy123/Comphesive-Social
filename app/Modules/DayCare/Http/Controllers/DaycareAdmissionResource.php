<?php

namespace App\Modules\DayCare\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DaycareAdmissionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'child_name' => $this->child_name,
            'admission_date' => $this->admission_date?->format('Y-m-d'),
            'status' => $this->status,
            'center' => $this->whenLoaded('center', fn () => [
                'name' => $this->center?->name,
            ]),
        ];
    }
}
