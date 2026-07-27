<?php

namespace App\Modules\DayCare\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DaycarePaymentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'admission_id' => $this->admission_id,
            'amount' => (float) $this->amount,
            'payment_date' => $this->payment_date?->format('Y-m-d'),
            'method' => $this->method,
            'receipt_number' => $this->receipt_number,
            'status' => $this->status,
        ];
    }
}
