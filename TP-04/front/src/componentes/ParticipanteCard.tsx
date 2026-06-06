import { useContext } from 'react';
import { Participante } from "../modelo/Participante";
import { ParticipantesContext } from '../context/ParticipantesContext'; // Asegurate de la ruta

// Solo recibimos el objeto participante, ya no la función onEliminar
interface Props {
  participante: Participante;
}

export const ParticipanteCard = ({ participante }: Props) => {
  // Consumimos el contexto para traer la función eliminar
  const { eliminar } = useContext(ParticipantesContext);

  return (
    <div className="bg-white p-5 rounded-xl shadow border-t-4 border-blue-500 hover:shadow-xl transition relative group">
      <button 
        // Usamos el id del participante. El "!" le asegura a TypeScript que el ID existe al momento de borrar.
        onClick={() => eliminar(participante.id!)} 
        className="absolute top-2 right-2 text-red-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition">
        Eliminar
      </button>
      
      <h3 className="text-xl font-bold text-gray-800">{participante.nombre}</h3>
      <p className="text-sm text-gray-500 mb-2">{participante.pais} • {participante.modalidad}</p>
      
      <div className="flex flex-wrap gap-1 mb-3">
        {participante.tecnologias.map(t => (
          <span key={t} className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded-full">
            {t}
          </span>
        ))}
      </div>
      
      <div className="flex justify-between items-center mt-4">
        <span className={`text-xs font-bold px-2 py-1 rounded ${
          participante.nivel === 'Avanzado' ? 'bg-red-100 text-red-700' : 
          participante.nivel === 'Intermedio' ? 'bg-yellow-100 text-yellow-700' : 
          'bg-green-100 text-green-700'
        }`}>
          {participante.nivel}
        </span>
      </div>
    </div>
  );
};