<?php

namespace App\Modules\DayCare\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\DayCare\Models\DaycareMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DaycareMessageController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = DaycareMessage::with('admission')->latest();

        if ($admissionId = $request->get('admission_id')) {
            $query->where('admission_id', $admissionId);
        }

        return $this->paginated($query->paginate(15), DaycareMessageResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'admission_id' => 'required|uuid|exists:daycare_admissions,id',
            'message' => 'required|string|max:2000',
        ]);

        $data['sender_id'] = $request->user()->id;

        $message = DaycareMessage::create($data);

        return $this->success(new DaycareMessageResource($message->load('admission')), 'Message sent', 201);
    }

    public function show(string $message): JsonResponse
    {
        $record = DaycareMessage::with('admission')->findOrFail($message);

        return $this->success(new DaycareMessageResource($record));
    }
}
