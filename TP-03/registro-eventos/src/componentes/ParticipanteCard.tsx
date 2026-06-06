import { Participante } from "../modelo/Participante";

// Definimos las Props que recibe este componente
interface Props {
  participante: Participante;
  onEliminar: (id: number) => void;
}

export const ParticipanteCard = ({ participante, onEliminar }: Props) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow border-t-4 border-blue-500 hover:shadow-xl transition relative group">
      <button 
        onClick={() => onEliminar(participante.id)} 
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