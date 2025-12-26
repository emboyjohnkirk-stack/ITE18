<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function index()
    {
        return response()->json(Payment::with(['student', 'tutor'])->paginate(20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'student_id' => 'required|exists:students,student_id',
            'tutor_id' => 'required|exists:tutors,tutor_id',
            'amount' => 'required|numeric|min:0',
            'payment_method' => 'required|string|max(255)',
            'payment_status' => 'required|string|max(255)',
            'payment_date' => 'required|date',
        ]);

        $payment = Payment::create($data);

        return response()->json($payment, 201);
    }

    public function show(string $id)
    {
        $payment = Payment::with(['student', 'tutor', 'session'])->findOrFail($id);
        return response()->json($payment);
    }

    public function update(Request $request, string $id)
    {
        $payment = Payment::findOrFail($id);

        $data = $request->validate([
            'student_id' => 'sometimes|required|exists:students,student_id',
            'tutor_id' => 'sometimes|required|exists:tutors,tutor_id',
            'amount' => 'sometimes|required|numeric|min:0',
            'payment_method' => 'sometimes|required|string|max(255)',
            'payment_status' => 'sometimes|required|string|max(255)',
            'payment_date' => 'sometimes|required|date',
        ]);

        $payment->update($data);

        return response()->json($payment);
    }

    public function destroy(string $id)
    {
        $payment = Payment::findOrFail($id);
        $payment->delete();

        return response()->json(null, 204);
    }
}

