<?php

namespace App\Modules\ECD\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EcdGrowthResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'ecd_child_id' => $this->ecd_child_id,
            'recorded_at' => $this->recorded_at?->format('Y-m-d'),
            'weight_kg' => (float) $this->weight_kg,
            'height_cm' => (float) $this->height_cm,
            'muac_cm' => $this->muac_cm ? (float) $this->muac_cm : null,
            'child' => $this->whenLoaded('child', fn () => [
                'full_name' => $this->child->full_name,
            ]),
        ];
    }
}
