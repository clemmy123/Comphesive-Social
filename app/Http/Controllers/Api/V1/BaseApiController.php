<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Pagination\LengthAwarePaginator;

abstract class BaseApiController extends Controller
{
    protected function paginated(LengthAwarePaginator $paginator, string $resourceClass): JsonResponse
    {
        return response()->json([
            'data' => $resourceClass::collection($paginator->items())->resolve(),
            'message' => 'Success',
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }

    protected function success(mixed $data, string $message = 'Success', int $code = 200): JsonResponse
    {
        $payload = ['message' => $message];

        if ($data instanceof JsonResource) {
            $payload['data'] = $data->resolve();
        } elseif (is_array($data) && array_is_list($data)) {
            $payload['data'] = $data;
        } else {
            $payload['data'] = $data;
        }

        return response()->json($payload, $code);
    }
}
