<?php

namespace App\Modules\ECD\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\ECD\Models\EcdHealthRecord;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EcdHealthController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = EcdHealthRecord::with('child')->latest('record_date');

        if ($childId = $request->get('ecd_child_id')) {
            $query->where('ecd_child_id', $childId);
        }

        return $this->paginated($query->paginate(15), EcdHealthResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'ecd_child_id' => 'required|uuid|exists:ecd_children,id',
            'record_date' => 'required|date',
            'condition' => 'required|string|max:255',
            'treatment' => 'nullable|string',
            'referral' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        $record = EcdHealthRecord::create($data);

        return $this->success(new EcdHealthResource($record->load('child')), 'Health record saved', 201);
    }

    public function show(string $health): JsonResponse
    {
        $record = EcdHealthRecord::with('child')->findOrFail($health);

        return $this->success(new EcdHealthResource($record));
    }

    public function update(Request $request, string $health): JsonResponse
    {
        $record = EcdHealthRecord::findOrFail($health);
        $data = $request->validate([
            'condition' => 'sometimes|string|max:255',
            'treatment' => 'nullable|string',
            'referral' => 'nullable|string|max:255',
        ]);
        $record->update($data);

        return $this->success(new EcdHealthResource($record->load('child')));
    }
}
