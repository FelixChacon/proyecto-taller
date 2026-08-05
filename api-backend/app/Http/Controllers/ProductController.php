<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    // GET /api/products
    public function index()
    {
        return response()->json(Product::orderBy('created_at', 'desc')->get(), 200);
    }

    // POST /api/products
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'codigo' => 'required|string|max:50|unique:products,codigo',
            'nombre' => 'required|string|max:255',
            'modelo' => 'nullable|string|max:255',
            'stock'  => 'required|integer|min:0',
        ]);

        $product = Product::create($validatedData);

        return response()->json($product, 201);
    }
}
