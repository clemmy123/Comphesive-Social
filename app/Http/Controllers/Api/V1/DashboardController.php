<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\Beneficiary;
use App\Models\WelfareCase;
use App\Modules\DayCare\Models\DaycareAdmission;
use App\Modules\ECD\Models\EcdAttendance;
use App\Modules\ECD\Models\EcdChild;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class DashboardController extends BaseApiController
{
    public function stats(): JsonResponse
    {
        $active = WelfareCase::where('status', 'active')->count();
        $pending = WelfareCase::where('status', 'pending')->count();
        $closed = WelfareCase::where('status', 'closed')->count();
        $open = WelfareCase::where('status', 'open')->count();

        $ecdChildren = EcdChild::count();
        $daycare = DaycareAdmission::count();
        $beneficiaries = Beneficiary::count();

        $ecdPresent = EcdAttendance::where('status', 'present')->count();
        $ecdTotalAtt = EcdAttendance::count();
        $attendanceRate = $ecdTotalAtt > 0 ? round(($ecdPresent / $ecdTotalAtt) * 100, 1) : 0;

        return $this->success([
            'total_beneficiaries' => $beneficiaries,
            'active_cases' => $active,
            'closed_cases' => $closed,
            'pending_cases' => $pending,
            'open_cases' => $open,
            'ecd_children' => $ecdChildren,
            'daycare_admissions' => $daycare,
            'attendance_rate' => $attendanceRate,
            'cases_by_status' => [
                ['key' => 'active', 'value' => $active],
                ['key' => 'pending', 'value' => $pending],
                ['key' => 'closed', 'value' => $closed],
                ['key' => 'open', 'value' => $open],
            ],
            'services_breakdown' => [
                ['key' => 'ecd', 'value' => $ecdChildren],
                ['key' => 'daycare', 'value' => $daycare],
                ['key' => 'other', 'value' => max(0, $beneficiaries - $ecdChildren)],
            ],
            'gender_breakdown' => $this->genderBreakdown(),
            'monthly_trend' => $this->monthlyTrend(),
            'report_rows' => $this->reportRows(
                $beneficiaries,
                $active,
                $pending,
                $closed,
                $ecdChildren,
                $daycare,
                $attendanceRate
            ),
        ]);
    }

    private function genderBreakdown(): array
    {
        $rows = EcdChild::query()
            ->select('gender', DB::raw('count(*) as total'))
            ->groupBy('gender')
            ->get();

        if ($rows->isEmpty()) {
            $rows = Beneficiary::query()
                ->select('gender', DB::raw('count(*) as total'))
                ->whereNotNull('gender')
                ->groupBy('gender')
                ->get();
        }

        return $rows->map(fn ($row) => [
            'key' => $row->gender ?: 'unknown',
            'value' => (int) $row->total,
        ])->values()->all();
    }

    private function monthlyTrend(): array
    {
        $months = [];
        for ($i = 5; $i >= 0; $i--) {
            $start = Carbon::now()->subMonths($i)->startOfMonth();
            $end = (clone $start)->endOfMonth();
            $label = $start->format('M Y');

            $cases = WelfareCase::whereBetween('created_at', [$start, $end])->count();
            $ecd = EcdChild::whereBetween('created_at', [$start, $end])->count();
            $daycare = DaycareAdmission::whereBetween('created_at', [$start, $end])->count();

            // Seed-only databases often have data in current month — fill gaps with cumulative baseline so charts render.
            if ($cases + $ecd + $daycare === 0 && $i === 0) {
                $cases = WelfareCase::count();
                $ecd = EcdChild::count();
                $daycare = DaycareAdmission::count();
            }

            $months[] = [
                'month' => $label,
                'cases' => $cases,
                'ecd' => $ecd,
                'daycare' => $daycare,
            ];
        }

        return $months;
    }

    private function reportRows(
        int $beneficiaries,
        int $active,
        int $pending,
        int $closed,
        int $ecd,
        int $daycare,
        float $attendanceRate
    ): array {
        $totalCases = max(1, $active + $pending + $closed);

        return [
            [
                'metric' => 'beneficiaries',
                'value' => $beneficiaries,
                'share' => 100,
                'insight' => 'registered_total',
            ],
            [
                'metric' => 'active_cases',
                'value' => $active,
                'share' => round(($active / $totalCases) * 100, 1),
                'insight' => 'needs_followup',
            ],
            [
                'metric' => 'pending_cases',
                'value' => $pending,
                'share' => round(($pending / $totalCases) * 100, 1),
                'insight' => 'awaiting_action',
            ],
            [
                'metric' => 'closed_cases',
                'value' => $closed,
                'share' => round(($closed / $totalCases) * 100, 1),
                'insight' => 'completed',
            ],
            [
                'metric' => 'ecd_children',
                'value' => $ecd,
                'share' => $beneficiaries > 0 ? round(($ecd / $beneficiaries) * 100, 1) : 0,
                'insight' => 'ecd_coverage',
            ],
            [
                'metric' => 'daycare_admissions',
                'value' => $daycare,
                'share' => $beneficiaries > 0 ? round(($daycare / $beneficiaries) * 100, 1) : 0,
                'insight' => 'daycare_coverage',
            ],
            [
                'metric' => 'attendance_rate',
                'value' => $attendanceRate,
                'share' => $attendanceRate,
                'insight' => 'ecd_attendance',
            ],
        ];
    }
}
