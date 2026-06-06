import React, { useState } from 'react';
import { initMercadoPago, Wallet } from '@mercadopago/sdk-react';

// 1. Inicializamos Mercado Pago con tu PUBLIC KEY (REEMPLAZA ESTE TEXTO)
initMercadoPago('APP_USR-129d6168-9732-4aec-8680-a4d5be937e52', { locale: 'es-AR' });

const listaCursos = [
  { id: 1, titulo: "Curso React Avanzado", precio: 25000, descripcion: "Domina Hooks, Context API y performance en el frontend." },
  { id: 2, titulo: "Curso DBA y SQL", precio: 40000, descripcion: "Diseño, optimización y gestión de bases de datos relacionales." },
  { id: 3, titulo: "Automatización con n8n y Docker", precio: 35000, descripcion: "Aprende a desplegar contenedores y automatizar flujos de trabajo." },
  { id: 4, titulo: "Data Science con Python y NumPy", precio: 45000, descripcion: "Análisis numérico, creación de matrices y filtrado de datos." },
  { id: 5, titulo: "Backend REST con Node.js", precio: 30000, descripcion: "Creación de APIs, middlewares y autenticación JWT." },
  { id: 6, titulo: "Git y GitHub Actions", precio: 20000, descripcion: "Control de versiones, CI/CD y validación automática de código." }
];

export default function CursosPage() {
  const [preferenceId, setPreferenceId] = useState<string | null>(null);
  const [cursoSeleccionado, setCursoSeleccionado] = useState<number | null>(null);
  const [cargando, setCargando] = useState<boolean>(false);

  const manejarCompra = async (cursoId: number, titulo: string, precio: number) => {
    setCargando(true);
    setCursoSeleccionado(cursoId);
    setPreferenceId(null); // Reseteamos por si clickea otro curso antes

    try {
      // 2. Hacemos la petición a nuestro Backend
      const response = await fetch('http://localhost:3000/create_preference', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: titulo,
          price: precio,
          quantity: 1
        })
      });

      const data = await response.json();
      
      // 3. Guardamos el ID que nos devuelve el backend
      if (data.id) {
        setPreferenceId(data.id);
      }
    } catch (error) {
      console.error("Error al obtener preferencia:", error);
      alert("Error al conectar con el servidor de pagos.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8 border-b dark:border-gray-700 pb-4">
        <h1 className="text-3xl font-bold text-blue-900 dark:text-blue-400">Catálogo de Cursos</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Potencia tu carrera en programación con nuestros cursos especializados.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listaCursos.map((curso) => (
          <div 
            key={curso.id} 
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-t-4 border-green-500 hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{curso.titulo}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 h-12">
                {curso.descripcion}
              </p>
              <p className="text-2xl font-black text-blue-600 dark:text-blue-400 mb-6">
                ${curso.precio.toLocaleString('es-AR')}
              </p>
            </div>

            {/* Lógica de renderizado del botón */}
           {/* 4. Si tenemos el ID, mostramos el botón oficial de Mercado Pago */}
            {cursoSeleccionado === curso.id && preferenceId ? (
              <div className="mt-auto">
               
                <Wallet initialization={{ preferenceId: preferenceId }} />
              </div>
            ) : (
              // De lo contrario, mostramos nuestro botón inicial
              <button 
                onClick={() => manejarCompra(curso.id, curso.titulo, curso.precio)}
                disabled={cargando && cursoSeleccionado === curso.id}
                className={`w-full text-white font-bold py-3 rounded-lg transition-colors shadow-sm mt-auto ${
                  cargando && cursoSeleccionado === curso.id 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600'
                }`}
              >
                {cargando && cursoSeleccionado === curso.id ? 'CARGANDO...' : 'QUIERO ESTE CURSO'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}