<?php

namespace App\Modules\ECD\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EcdHealthResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'ecd_child_id' => $this->ecd_child_id,
            'record_date' => $this->record_date?->format('Y-m-d'),
            'condition' => $this->condition,
            'treatment' => $this->treatment,
            'referral' => $this->referral,
            'child' => $this->whenLoaded('child', fn () => [
                'full_name' => $this->child->full_name,
            ]),
        ];
    }
}
