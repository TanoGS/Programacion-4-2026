import { Link } from "react-router-dom";
import { useContext } from "react";
import { ParticipantesContext } from "../context/ParticipantesContext";
import { ParticipanteCard } from "../componentes/ParticipanteCard";


export default function ListaPage() {
  const { participantes } = useContext(ParticipantesContext);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-900">Participantes</h1>
        <Link to="/nuevo" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
          Nuevo participante
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {participantes.map(p => (
          <ParticipanteCard key={p.id} participante={p} />
        ))}
      </div>
    </div>
  );
}