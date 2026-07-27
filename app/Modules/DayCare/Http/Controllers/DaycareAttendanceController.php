<?php

namespace App\Modules\DayCare\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\DayCare\Models\DaycareAttendance;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DaycareAttendanceController extends BaseApiController
{
    public function index(Request $request): JsonResponse
    {
        $query = DaycareAttendance::with('admission')->latest('date');

        if ($admissionId = $request->get('admission_id')) {
            $query->where('admission_id', $admissionId);
        }

        return $this->paginated($query->paginate(15), DaycareAttendanceResource::class);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'admission_id' => 'required|uuid|exists:daycare_admissions,id',
            'date' => 'required|date',
            'check_in' => 'nullable|string',
            'check_out' => 'nullable|string',
            'status' => 'required|in:present,absent',
        ]);

        $record = DaycareAttendance::updateOrCreate(
            ['admission_id' => $data['admission_id'], 'date' => $data['date']],
            $data
        );

        return $this->success(new DaycareAttendanceResource($record->load('admission')), 'Attendance saved', 201);
    }

    public function show(string $attendance): JsonResponse
    {
        $record = DaycareAttendance::with('admission')->findOrFail($attendance);

        return $this->success(new DaycareAttendanceResource($record));
    }
}
