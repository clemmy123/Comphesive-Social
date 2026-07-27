<?php

namespace App\Modules\ECD\Http\Controllers;

use App\Http\Controllers\Api\V1\BaseApiController;
use App\Modules\ECD\Models\EcdAttendance;
use App\Modules\ECD\Models\EcdChild;
use App\Modules\ECD\Models\EcdGrowthRecord;
use Illuminate\Http\JsonResponse;

class EcdReportController extends BaseApiController
{
    public function summary(): JsonResponse
    {
        $total = EcdChild::count();
        $active = EcdChild::where('status', 'active')->count();

        $attendanceTotal = EcdAttendance::count();
        $present = EcdAttendance::where('status', 'present')->count();
        $attendanceRate = $attendanceTotal > 0 ? round(($present / $attendanceTotal) * 100, 1) : 0;

        $growthAlerts = EcdGrowthRecord::where('weight_kg', '<', 10)->count();

        return $this->success([
            'total_children' => $total,
            'active_children' => $active,
            'attendance_rate' => $attendanceRate,
            'growth_alerts' => $growthAlerts,
        ]);
    }
}
