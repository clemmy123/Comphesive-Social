<?php

namespace App\Modules\ECD\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EcdAttendanceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'ecd_child_id' => $this->ecd_child_id,
            'date' => $this->date?->format('Y-m-d'),
            'status' => $this->status,
            'child' => $this->whenLoaded('child', fn () => [
                'full_name' => $this->child->full_name,
            ]),
        ];
    }
}
