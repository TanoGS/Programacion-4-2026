import { useState, useEffect } from 'react';
import { Formulario } from './componentes/Formulario';
import { Filtros, type FiltrosState } from './componentes/Filtros';
import { ParticipanteCard } from './componentes/ParticipanteCard';
import { Participante } from './modelo/Participante';

function App() {
  // 1. Inicialización con LocalStorage (Recuperar al cargar)
  const [participantes, setParticipantes] = useState<Participante[]>(() => {
    const guardados = localStorage.getItem("participantes");
    if (guardados) {
      return JSON.parse(guardados); // Convertimos el texto JSON a array de nuevo
    }
    return []; // Si no hay nada, devolvemos un array vacío
  });

  const [filtros, setFiltros] = useState<FiltrosState>({
    nombre: '', modalidad: 'Todas', nivel: 'Todos'
  });

  // 2. Persistencia (Guardar automáticamente)
  useEffect(() => {
    // Este efecto se ejecuta cada vez que el array "participantes" cambia
    localStorage.setItem("participantes", JSON.stringify(participantes));
  }, [participantes]);

  // 3. Funciones pasadas como Props
  const agregarParticipante = (nuevo: Participante) => {
    setParticipantes([...participantes, nuevo]);
  };

  const eliminarParticipante = (id: number) => {
    setParticipantes(participantes.filter(p => p.id !== id));
  };

  const resetearDatos = () => {
    if (window.confirm("¿Seguro que deseas borrar todos los registros?")) {
      localStorage.removeItem("participantes");
      setParticipantes([]);
    }
  };

  // 4. Filtros Combinados (Lógica AND)
  const filtrados = participantes.filter(p => {
    const matchNombre = p.nombre.toLowerCase().includes(filtros.nombre.toLowerCase());
    const matchModalidad = filtros.modalidad === 'Todas' || p.modalidad === filtros.modalidad;
    const matchNivel = filtros.nivel === 'Todos' || p.nivel === filtros.nivel;
    
    // Todos deben ser verdaderos (AND lógico)
    return matchNombre && matchModalidad && matchNivel;
  });

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">Registro de Eventos Tech</h1>
        
        {/* Botón Resetear Datos */}
        <button 
          onClick={resetearDatos}
          className="mt-4 text-sm bg-red-100 text-red-600 px-4 py-2 rounded-full hover:bg-red-200 transition font-semibold shadow-sm"
        >
          Resetear datos (Borrar Storage)
        </button>
      </header>

      {/* Uso de Componentes con Props */}
      <Formulario onAgregar={agregarParticipante} />
      <Filtros filtros={filtros} setFiltros={setFiltros} />

      <section>
        {/* Contador dinámico */}
        <div className="mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Asistentes</h2>
          <span className="text-blue-700 font-bold bg-blue-50 px-3 py-1 rounded-full text-sm">
            Mostrando {filtrados.length} de {participantes.length} participantes.
          </span>
        </div>

        {/* Mensaje vacío o Grilla de Tarjetas */}
        {filtrados.length === 0 ? (
          <div className="text-center p-12 bg-white rounded-xl shadow-sm border border-dashed border-gray-300">
            <p className="text-gray-500 text-lg font-medium">No hay participantes registrados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtrados.map(p => (
              <ParticipanteCard 
                key={p.id} 
                participante={p} 
                onEliminar={eliminarParticipante} 
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;