<?php

namespace App\Modules\DayCare\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DaycareAttendanceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'admission_id' => $this->admission_id,
            'date' => $this->date?->format('Y-m-d'),
            'check_in' => $this->check_in,
            'check_out' => $this->check_out,
            'status' => $this->status,
            'admission' => $this->whenLoaded('admission', fn () => [
                'child_name' => $this->admission->child_name,
            ]),
        ];
    }
}
