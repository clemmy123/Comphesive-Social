<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\DashboardController;
use App\Modules\ECD\Http\Controllers\EcdChildController;
use App\Modules\ECD\Http\Controllers\EcdParentController;
use App\Modules\ECD\Http\Controllers\EcdGrowthController;
use App\Modules\ECD\Http\Controllers\EcdAttendanceController;
use App\Modules\ECD\Http\Controllers\EcdHealthController;
use App\Modules\ECD\Http\Controllers\EcdStaffController;
use App\Modules\ECD\Http\Controllers\EcdReportController;
use App\Modules\DayCare\Http\Controllers\DaycareAdmissionController;
use App\Modules\DayCare\Http\Controllers\DaycareAttendanceController;
use App\Modules\DayCare\Http\Controllers\DaycareActivityController;
use App\Modules\DayCare\Http\Controllers\DaycareMealController;
use App\Modules\DayCare\Http\Controllers\DaycarePaymentController;
use App\Modules\DayCare\Http\Controllers\DaycareMessageController;

Route::prefix('v1')->group(function () {
    Route::post('/auth/login', [AuthController::class, 'login'])->middleware('throttle:10,1');
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::get('/dashboard/stats', [DashboardController::class, 'stats']);

        Route::prefix('ecd')->group(function () {
            Route::apiResource('children', EcdChildController::class)->only(['index', 'store', 'show', 'update', 'destroy']);
            Route::apiResource('parents', EcdParentController::class)->only(['index', 'store', 'show', 'update', 'destroy']);
            Route::apiResource('growth', EcdGrowthController::class)->only(['index', 'store', 'show']);
            Route::apiResource('attendance', EcdAttendanceController::class)->only(['index', 'store', 'show']);
            Route::apiResource('health', EcdHealthController::class)->only(['index', 'store', 'show', 'update']);
            Route::apiResource('staff', EcdStaffController::class)->only(['index', 'store', 'show', 'update', 'destroy']);
            Route::get('reports/summary', [EcdReportController::class, 'summary']);
        });

        Route::prefix('daycare')->group(function () {
            Route::apiResource('admissions', DaycareAdmissionController::class)->only(['index', 'store', 'show', 'update', 'destroy']);
            Route::apiResource('attendance', DaycareAttendanceController::class)->only(['index', 'store', 'show']);
            Route::apiResource('activities', DaycareActivityController::class)->only(['index', 'store', 'show']);
            Route::apiResource('meals', DaycareMealController::class)->only(['index', 'store', 'show']);
            Route::apiResource('payments', DaycarePaymentController::class)->only(['index', 'store', 'show']);
            Route::apiResource('messages', DaycareMessageController::class)->only(['index', 'store', 'show']);
        });
    });
});
