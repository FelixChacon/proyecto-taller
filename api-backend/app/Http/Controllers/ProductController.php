json(Product::orderBy('created_at', 'desc')->get());
    }

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'codigo' => 'required|unique:products,codigo',
            'nombre' => 'required|string|max:255',
            'modelo' => 'nullable|string|max:255',
            'stock' => 'required|integer|min:0'
        ]);

        $product = Product::create($validatedData);

        return response()->json([
            'message' => 'Producto guardado con éxito',
            'producto' => $product
        ], 201);
    }
}