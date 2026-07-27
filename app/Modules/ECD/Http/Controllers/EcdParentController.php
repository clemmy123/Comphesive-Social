<?php

namespace App\Modules\ECD\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\ECD\Models\EcdParent;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EcdParentController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = EcdParent::latest();

        if ($search = $request->get('search')) {
            $query->where('full_name', 'like', "%{$search}%");
        }

        return $this->paginated($query->paginate(15), EcdParentResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'full_name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'relationship' => 'required|string|max:50',
            'nida_number' => 'nullable|string|max:30',
            'address' => 'nullable|string',
        ]);

        $parent = EcdParent::create($data);

        return $this->success(new EcdParentResource($parent), 'Parent registered', 201);
    }

    public function show(string $parent): JsonResponse
    {
        $record = EcdParent::with('children')->findOrFail($parent);

        return $this->success(new EcdParentResource($record));
    }

    public function update(Request $request, string $parent): JsonResponse
    {
        $record = EcdParent::findOrFail($parent);
        $data = $request->validate([
            'full_name' => 'sometimes|string|max:255',
            'phone' => 'sometimes|string|max:20',
            'relationship' => 'sometimes|string|max:50',
        ]);

        $record->update($data);

        return $this->success(new EcdParentResource($record));
    }

    public function destroy(string $parent): JsonResponse
    {
        EcdParent::findOrFail($parent)->delete();

        return $this->success(null, 'Parent removed');
    }
}
