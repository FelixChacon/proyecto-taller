import { useEffect, useState } from 'react'

function App() {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorApi, setErrorApi] = useState(null)
  
  const [form, setForm] = useState({
    codigo: '',
    nombre: '',
    modelo: '',
    stock: 0
  })

  const cargarProductos = () => {
  setLoading(true)
  setErrorApi(null)
  
  fetch('http://localhost:8000/api/products')
    .then(res => {
      if (!res.ok) throw new Error(`Error en el servidor: status ${res.status}`)
      return res.json()
    })
    .then(data => {
      // Soporta tanto array directo [...] como respuesta envuelta { data: [...] }
      const lista = Array.isArray(data) ? data : (data.data || [])
      setProductos(lista)
      setLoading(false)
    })
    .catch(err => {
      console.error('Error al cargar productos:', err)
      setErrorApi(err.message)
      setLoading(false)
    })
}

  useEffect(() => {
    cargarProductos()
  }, [])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
  e.preventDefault()
  
  fetch('http://localhost:8000/api/products', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Accept': 'application/json' // OBLIGATORIO para que Laravel devuelva JSON en errores 422
    },
    body: JSON.stringify(form)
  })
    .then(async res => {
      const data = await res.json()
      if (!res.ok) {
        // Si Laravel devuelve errores de validación, los extraemos
        const msg = data.message || 'Error al guardar el producto'
        throw new Error(msg)
      }
      return data
    })
    .then(() => {
      setForm({ codigo: '', nombre: '', modelo: '', stock: 0 })
      cargarProductos()
    })
    .catch(err => alert(err.message))
}

  return (
    <div style={{ padding: '30px', fontFamily: 'system-ui, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Control de Stock - Taller</h1>

      {/* Alerta de Error de Conexión */}
      {errorApi && (
        <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#991b1b', padding: '15px', borderRadius: '6px', marginBottom: '20px' }}>
          <strong>Atención:</strong> No se pudo conectar con la API ({errorApi}). Revisa que el backend esté corriendo.
        </div>
      )}

      {/* Formulario */}
      <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #e2e8f0' }}>
        <h3>Agregar Nuevo Producto</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <input
            type="text"
            name="codigo"
            placeholder="Código / SKU"
            value={form.codigo}
            onChange={handleChange}
            required
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <input
            type="text"
            name="nombre"
            placeholder="Nombre del Producto"
            value={form.nombre}
            onChange={handleChange}
            required
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <input
            type="text"
            name="modelo"
            placeholder="Modelo / Compatibilidad"
            value={form.modelo}
            onChange={handleChange}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <input
            type="number"
            name="stock"
            placeholder="Cantidad Inicial"
            value={form.stock}
            onChange={handleChange}
            required
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button type="submit" style={{ gridColumn: 'span 2', padding: '10px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Guardar en Inventario
          </button>
        </form>
      </div>

      {/* Tabla */}
      <h3>Inventario Actual</h3>
      {loading ? (
        <p>Cargando productos...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#e2e8f0' }}>
              <th style={{ padding: '10px' }}>Código</th>
              <th style={{ padding: '10px' }}>Nombre</th>
              <th style={{ padding: '10px' }}>Modelo</th>
              <th style={{ padding: '10px' }}>Stock</th>
            </tr>
          </thead>
          <tbody>
            {!Array.isArray(productos) || productos.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: '15px', textAlign: 'center' }}>No hay productos registrados aún.</td>
              </tr>
            ) : (
              productos.map(prod => (
                <tr key={prod.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '10px' }}>{prod.codigo}</td>
                  <td style={{ padding: '10px' }}>{prod.nombre}</td>
                  <td style={{ padding: '10px' }}>{prod.modelo || '-'}</td>
                  <td style={{ padding: '10px', fontWeight: 'bold', color: prod.stock < 5 ? '#dc2626' : '#16a34a' }}>
                    {prod.stock} unidades
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App