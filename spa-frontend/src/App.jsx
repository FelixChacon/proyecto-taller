import { useEffect, useState } from 'react'

function App() {
  const [datos, setDatos] = useState(null)

  useEffect(() => {
    fetch('http://localhost:8000/api/estado')
      .then(response => response.json())
      .then(data => setDatos(data))
      .catch(error => console.error('Error al conectar con la API:', error))
  }, [])

  return (
    <>
      <h1>Panel de Taller (Frontend)</h1>

      {datos ? (
        <div>
          <p><strong>Estado:</strong> {datos.status}</p>
          <p><strong>Mensaje:</strong> {datos.mensaje}</p>
          <p><strong>Hora de la API:</strong> {datos.fecha}</p>
        </div>
      ) : (
        <p>Conectando con el backend de Laravel...</p>
      )}
    </>
  )
}

export default App
