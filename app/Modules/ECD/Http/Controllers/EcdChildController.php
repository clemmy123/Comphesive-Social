<?php

namespace App\Modules\ECD\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\ECD\Models\EcdChild;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class EcdChildController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = EcdChild::with('center')->latest();

        if ($search = $request->get('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('full_name', 'like', "%{$search}%")
                    ->orWhere('registration_number', 'like', "%{$search}%");
            });
        }

        return $this->paginated($query->paginate(15), EcdChildResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'full_name' => 'required|string|max:255',
            'date_of_birth' => 'required|date',
            'gender' => 'required|in:male,female',
            'admission_date' => 'required|date',
            'ecd_center_id' => 'nullable|uuid|exists:ecd_centers,id',
        ]);

        $data['registration_number'] = 'ECD-'.now()->format('Y').'-'.strtoupper(Str::random(6));
        $data['status'] = 'active';

        $child = EcdChild::create($data);

        return $this->success(new EcdChildResource($child->load('center')), 'Child registered', 201);
    }

    public function show(string $child): JsonResponse
    {
        $record = EcdChild::with('center', 'parents')->findOrFail($child);

        return $this->success(new EcdChildResource($record));
    }

    public function update(Request $request, string $child): JsonResponse
    {
        $record = EcdChild::findOrFail($child);
        $data = $request->validate([
            'full_name' => 'sometimes|string|max:255',
            'status' => 'sometimes|in:active,graduated,withdrawn',
            'ecd_center_id' => 'nullable|uuid|exists:ecd_centers,id',
        ]);

        $record->update($data);

        return $this->success(new EcdChildResource($record->fresh('center')));
    }

    public function destroy(string $child): JsonResponse
    {
        EcdChild::findOrFail($child)->delete();

        return $this->success(null, 'Child withdrawn');
    }
}
