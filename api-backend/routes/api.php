<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CalculadoraController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/estado', function () {
    return response()->json([
        'status' => 'Conectado',
        'mensaje' => 'La API del taller esta respondiendo perfectamente',
        'fecha' => now()->toIso8601String()
    ]);
});

Route::apiResource('products', ProductController::class);

Route::get('/calculadora/{num1}/{num2}', [CalculadoraController::class, 'calculadora']);

