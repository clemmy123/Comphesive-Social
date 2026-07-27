<?php

namespace App\Modules\ECD\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\ECD\Models\EcdGrowthRecord;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EcdGrowthController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = EcdGrowthRecord::with('child')->latest('recorded_at');

        if ($childId = $request->get('ecd_child_id')) {
            $query->where('ecd_child_id', $childId);
        }

        return $this->paginated($query->paginate(15), EcdGrowthResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'ecd_child_id' => 'required|uuid|exists:ecd_children,id',
            'recorded_at' => 'required|date',
            'weight_kg' => 'required|numeric|min:0',
            'height_cm' => 'required|numeric|min:0',
            'muac_cm' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        $record = EcdGrowthRecord::create($data);

        return $this->success(new EcdGrowthResource($record->load('child')), 'Growth recorded', 201);
    }

    public function show(string $growth): JsonResponse
    {
        $record = EcdGrowthRecord::with('child')->findOrFail($growth);

        return $this->success(new EcdGrowthResource($record));
    }
}
