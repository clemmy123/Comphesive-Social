<?php

namespace App\Modules\ECD\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\ECD\Models\EcdAttendance;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EcdAttendanceController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = EcdAttendance::with('child')->latest('date');

        if ($childId = $request->get('ecd_child_id')) {
            $query->where('ecd_child_id', $childId);
        }

        return $this->paginated($query->paginate(15), EcdAttendanceResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'ecd_child_id' => 'required|uuid|exists:ecd_children,id',
            'date' => 'required|date',
            'status' => 'required|in:present,absent,late',
        ]);

        $data['recorded_by'] = $request->user()->id;

        $record = EcdAttendance::updateOrCreate(
            ['ecd_child_id' => $data['ecd_child_id'], 'date' => $data['date']],
            $data
        );

        return $this->success(new EcdAttendanceResource($record->load('child')), 'Attendance saved', 201);
    }

    public function show(string $attendance): JsonResponse
    {
        $record = EcdAttendance::with('child')->findOrFail($attendance);

        return $this->success(new EcdAttendanceResource($record));
    }
}
