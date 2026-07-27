<?php

namespace App\Modules\ECD\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\ECD\Models\EcdStaff;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EcdStaffController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = EcdStaff::with('center')->latest();

        if ($search = $request->get('search')) {
            $query->where('full_name', 'like', "%{$search}%");
        }

        return $this->paginated($query->paginate(15), EcdStaffResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'full_name' => 'required|string|max:255',
            'role' => 'required|string|max:50',
            'phone' => 'required|string|max:20',
            'ecd_center_id' => 'nullable|uuid|exists:ecd_centers,id',
            'email' => 'nullable|email',
        ]);

        $staff = EcdStaff::create($data);

        return $this->success(new EcdStaffResource($staff->load('center')), 'Staff added', 201);
    }

    public function show(string $staff): JsonResponse
    {
        $record = EcdStaff::with('center')->findOrFail($staff);

        return $this->success(new EcdStaffResource($record));
    }

    public function update(Request $request, string $staff): JsonResponse
    {
        $record = EcdStaff::findOrFail($staff);
        $data = $request->validate([
            'full_name' => 'sometimes|string|max:255',
            'role' => 'sometimes|string|max:50',
            'phone' => 'sometimes|string|max:20',
            'is_active' => 'sometimes|boolean',
        ]);
        $record->update($data);

        return $this->success(new EcdStaffResource($record->load('center')));
    }

    public function destroy(string $staff): JsonResponse
    {
        EcdStaff::findOrFail($staff)->delete();

        return $this->success(null, 'Staff removed');
    }
}
