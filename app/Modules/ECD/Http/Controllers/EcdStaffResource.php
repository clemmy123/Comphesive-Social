<?php

namespace App\Modules\ECD\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EcdStaffResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'full_name' => $this->full_name,
            'role' => $this->role,
            'phone' => $this->phone,
            'email' => $this->email,
            'center' => $this->whenLoaded('center', fn () => [
                'name' => $this->center?->name,
            ]),
        ];
    }
}
