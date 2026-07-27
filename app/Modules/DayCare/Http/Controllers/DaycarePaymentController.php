<?php

namespace App\Modules\DayCare\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\DayCare\Models\DaycarePayment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class DaycarePaymentController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = DaycarePayment::latest('payment_date');

        if ($admissionId = $request->get('admission_id')) {
            $query->where('admission_id', $admissionId);
        }

        return $this->paginated($query->paginate(15), DaycarePaymentResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'admission_id' => 'required|uuid|exists:daycare_admissions,id',
            'amount' => 'required|numeric|min:0',
            'payment_date' => 'required|date',
            'method' => 'required|in:cash,mobile_money,bank',
        ]);

        $data['receipt_number'] = 'RCP-'.now()->format('Ymd').'-'.strtoupper(Str::random(5));
        $data['status'] = 'paid';

        $payment = DaycarePayment::create($data);

        return $this->success(new DaycarePaymentResource($payment), 'Payment recorded', 201);
    }

    public function show(string $payment): JsonResponse
    {
        $record = DaycarePayment::findOrFail($payment);

        return $this->success(new DaycarePaymentResource($record));
    }
}
