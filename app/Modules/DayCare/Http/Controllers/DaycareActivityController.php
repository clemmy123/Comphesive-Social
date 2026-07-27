<?php

namespace App\Modules\DayCare\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\DayCare\Models\DaycareActivity;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DaycareActivityController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = DaycareActivity::latest('activity_date');

        return $this->paginated($query->paginate(15), DaycareActivityResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'activity_date' => 'required|date',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'daycare_center_id' => 'nullable|uuid|exists:daycare_centers,id',
        ]);

        $activity = DaycareActivity::create($data);

        return $this->success(new DaycareActivityResource($activity), 'Activity logged', 201);
    }

    public function show(string $activity): JsonResponse
    {
        $record = DaycareActivity::findOrFail($activity);

        return $this->success(new DaycareActivityResource($record));
    }
}
