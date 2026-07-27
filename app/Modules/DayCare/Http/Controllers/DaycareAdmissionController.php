<?php

namespace App\Modules\DayCare\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\DayCare\Models\DaycareAdmission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DaycareAdmissionController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = DaycareAdmission::with('center')->latest();

        if ($search = $request->get('search')) {
            $query->where('child_name', 'like', "%{$search}%");
        }

        return $this->paginated($query->paginate(15), DaycareAdmissionResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'child_name' => 'required|string|max:255',
            'admission_date' => 'required|date',
            'daycare_center_id' => 'nullable|uuid|exists:daycare_centers,id',
        ]);

        $data['status'] = 'active';

        $admission = DaycareAdmission::create($data);

        return $this->success(new DaycareAdmissionResource($admission->load('center')), 'Admission created', 201);
    }

    public function show(string $admission): JsonResponse
    {
        $record = DaycareAdmission::with('center')->findOrFail($admission);

        return $this->success(new DaycareAdmissionResource($record));
    }

    public function update(Request $request, string $admission): JsonResponse
    {
        $record = DaycareAdmission::findOrFail($admission);
        $data = $request->validate([
            'child_name' => 'sometimes|string|max:255',
            'status' => 'sometimes|in:active,withdrawn,graduated',
        ]);
        $record->update($data);

        return $this->success(new DaycareAdmissionResource($record->load('center')));
    }

    public function destroy(string $admission): JsonResponse
    {
        DaycareAdmission::findOrFail($admission)->delete();

        return $this->success(null, 'Admission removed');
    }
}
