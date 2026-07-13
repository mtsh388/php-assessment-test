<?php

namespace App\Services;

class SeatGeneratorService
{
    public function generate(string $aircraft)
    {
        $map = [
            'ATR' => ['rows' => range(1, 18), 'seats' => ['A', 'C', 'D', 'F']],
            'Airbus 320' => ['rows' => range(1, 32), 'seats' => ['A', 'B', 'C', 'D', 'E', 'F']],
            'Boeing 737 Max' => ['rows' => range(1, 32), 'seats' => ['A', 'B', 'C', 'D', 'E', 'F']],
        ];

        $config = $map[$aircraft];
        $allSeats = [];
        foreach ($config['rows'] as $r) {
            foreach ($config['seats'] as $s) {
                $allSeats[] = $r . $s;
            }
        }

        shuffle($allSeats);
        return array_slice($allSeats, 0, 3);
    }
}
