<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CalculadoraController extends Controller
{
    public function index()
    {
        return "echo";
    }

    // Ruta de ejemplo: http://localhost:8000/api/calculadora?num1=5&num2=10
    public function calculadora($num1 = 0, $num2 = 0)
    {
       

        // 1. Realizar la operación
        $resultado = $num1 + $num2;

        // 2. Retornar el resultado
        return "El resultado de la suma es: " . $resultado;
    }
}