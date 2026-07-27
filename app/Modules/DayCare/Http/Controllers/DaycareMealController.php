<?php

namespace App\Modules\DayCare\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\DayCare\Models\DaycareMeal;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DaycareMealController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = DaycareMeal::latest('meal_date');

        return $this->paginated($query->paginate(15), DaycareMealResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'meal_date' => 'required|date',
            'meal_type' => 'required|in:breakfast,lunch,snack',
            'menu' => 'required|string|max:255',
            'admission_id' => 'nullable|uuid|exists:daycare_admissions,id',
            'consumed' => 'boolean',
        ]);

        $meal = DaycareMeal::create($data);

        return $this->success(new DaycareMealResource($meal), 'Meal recorded', 201);
    }

    public function show(string $meal): JsonResponse
    {
        $record = DaycareMeal::findOrFail($meal);

        return $this->success(new DaycareMealResource($record));
    }
}
