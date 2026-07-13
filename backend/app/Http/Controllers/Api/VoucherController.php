<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreVoucherRequest;
use App\Models\Voucher;
use App\Services\SeatGeneratorService;
use Illuminate\Http\Request;

class VoucherController extends Controller
{
    public function check(Request $request)
    {
        $exists = Voucher::where('flight_number', $request->flightNumber)
            ->where('flight_date', $request->date)
            ->exists();
        return response()->json(['exists' => $exists]);
    }

    public function generate(StoreVoucherRequest $request, SeatGeneratorService $service)
    {
        $validated = $request->validated();

        $seats = $service->generate($validated['aircraft']);

        $voucher = Voucher::create([
            'crew_name' => $validated['name'],
            'crew_id' => $validated['id'],
            'flight_number' => $validated['flightNumber'],
            'flight_date' => $validated['date'],
            'aircraft_type' => $validated['aircraft'],
            'seat1' => $seats[0],
            'seat2' => $seats[1],
            'seat3' => $seats[2],
        ]);

        return response()->json(['success' => true, 'seats' => $seats]);
    }
}
