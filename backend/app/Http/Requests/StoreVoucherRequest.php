<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreVoucherRequest extends FormRequest
{

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'id' => 'required|string',
            'flightNumber' => [
                'required',
                'string',
                Rule::unique('vouchers', 'flight_number')->where(function ($query) {
                    return $query->where('flight_date', $this->date);
                }),
            ],
            'date' => 'required|date_format:d-m-Y|after_or_equal:today',
            'aircraft' => 'required|in:ATR,Airbus 320,Boeing 737 Max',
        ];
    }

    public function messages(): array
    {
        return [
            'date.after_or_equal' => 'Tanggal penerbangan tidak boleh di masa lalu.',
            'date.date_format' => 'Tanggal penerbangan harus menggunakan format DD-MM-YYYY.',
            'aircraft.in' => 'Tipe pesawat tidak valid. Pilih antara ATR, Airbus 320, atau Boeing 737 Max.',
            'name.required' => 'Nama kru wajib diisi.',
            'id.required' => 'ID kru wajib diisi.',
            'flightNumber.required' => 'Nomor penerbangan wajib diisi.',
            'flightNumber.unique' => 'Voucher untuk penerbangan ini pada tanggal tersebut sudah pernah dibuat.',
        ];
    }
}
