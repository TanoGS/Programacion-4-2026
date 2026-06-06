import { useContext, useState } from "react";
import { ParticipantesContext } from "../context/ParticipantesContext";
import { ParticipanteCard } from "../componentes/ParticipanteCard";
import { Filtros, type FiltrosState } from "../componentes/Filtros";

export default function ListaPage() {
  const { participantes } = useContext(ParticipantesContext);

 
  const [filtros, setFiltros] = useState<FiltrosState>({
    nombre: '', modalidad: 'Todas', nivel: 'Todos'
  });

 
  const participantesFiltrados = participantes.filter(p => {
    const coincideNombre = p.nombre.toLowerCase().includes(filtros.nombre.toLowerCase());
    const coincideModalidad = filtros.modalidad === 'Todas' || p.modalidad === filtros.modalidad;
    const coincideNivel = filtros.nivel === 'Todos' || p.nivel === filtros.nivel;
    return coincideNombre && coincideModalidad && coincideNivel;
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-900 mb-6">Participantes</h1>

    
      <Filtros filtros={filtros} setFiltros={setFiltros} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {participantesFiltrados.length > 0 ? (
          participantesFiltrados.map(p => (
            <ParticipanteCard key={p.id} participante={p} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 py-10">
            No se encontraron participantes con esos filtros.
          </p>
        )}
      </div>
    </div>
  );
}