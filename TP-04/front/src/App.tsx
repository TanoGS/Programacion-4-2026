import { useState, useContext } from 'react';
import { ParticipantesContext } from './context/ParticipantesContext'; // Verificá la ruta
import { Formulario } from './componentes/Formulario';
import { Filtros, type FiltrosState } from './componentes/Filtros';
import { ParticipanteCard } from './componentes/ParticipanteCard';
export default function App() {
  // 1. Traemos la lista mágica desde nuestro Contexto Global (Base de Datos)
  // Agregamos un fallback a un arreglo vacío [] por si el contexto aún está cargando
  const { participantes = [] } = useContext(ParticipantesContext) || {};

  // 2. Mantenemos el estado de los filtros localmente
  const [filtros, setFiltros] = useState<FiltrosState>({
    nombre: '', modalidad: 'Todas', nivel: 'Todos'
  });

  // 3. Filtramos la lista que vino del backend antes de mostrarla
  const participantesFiltrados = participantes.filter(p => {
    const coincideNombre = p.nombre.toLowerCase().includes(filtros.nombre.toLowerCase());
    const coincideModalidad = filtros.modalidad === 'Todas' || p.modalidad === filtros.modalidad;
    const coincideNivel = filtros.nivel === 'Todos' || p.nivel === filtros.nivel;
    return coincideNombre && coincideModalidad && coincideNivel;
  });

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-8">
        Gestión de Participantes
      </h1>
      
      {/* El Formulario ahora se maneja solo con el Contexto */}
      <Formulario /> 
      
      {/* Filtros sigue recibiendo props porque es un estado local de App */}
      <Filtros filtros={filtros} setFiltros={setFiltros} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {participantesFiltrados.length > 0 ? (
          participantesFiltrados.map(p => (
            // La Card ahora solo recibe el participante
            <ParticipanteCard key={p.id} participante={p} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 py-10 font-medium">
            No se encontraron participantes.
          </p>
        )}
      </div>
    </div>
  );
}