<?php

namespace App\Modules\DayCare\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DaycareMessageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'admission_id' => $this->admission_id,
            'message' => $this->message,
            'created_at' => $this->created_at?->toIso8601String(),
            'admission' => $this->whenLoaded('admission', fn () => [
                'child_name' => $this->admission->child_name,
            ]),
        ];
    }
}
