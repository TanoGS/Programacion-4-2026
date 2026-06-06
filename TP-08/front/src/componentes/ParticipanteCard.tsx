import { useContext } from 'react';
import { useNavigate } from "react-router-dom";
import { Participante } from "../modelo/Participante";
import { ParticipantesContext } from '../context/ParticipantesContext';
import { useAuth } from '../context/AuthProvider';

interface Props {
  participante: Participante;
}

export const ParticipanteCard = ({ participante }: Props) => {
  const { eliminar } = useContext(ParticipantesContext);
  const { user } = useAuth(); 
  const navigate = useNavigate();

  return (
    <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white p-5 rounded-xl shadow border-t-4 border-blue-500 hover:shadow-xl transition relative group">
      
      {/* Botón Eliminar */}
      {user?.rol === "ADMIN" && (
        <button 
          onClick={() => eliminar(participante.id!)} 
          className="absolute top-2 right-2 text-red-300 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 opacity-0 group-hover:opacity-100 transition"
        >
          Eliminar
        </button>
      )}
      
     
      <h3 className="text-xl font-bold text-gray-800 dark:text-white">
        {participante.nombre}
      </h3>
      
     
      <p className="text-sm text-gray-500 dark:text-gray-300 mb-2">
        {participante.edad} años • {participante.pais} • {participante.modalidad}
      </p>
      
     
      <div className="flex flex-wrap gap-1 mb-3">
        {participante.tecnologias.map(t => (
          <span key={t} className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-200 text-[10px] px-2 py-0.5 rounded-full border dark:border-blue-700">
            {t}
          </span>
        ))}
      </div>
      
      <div className="flex justify-between items-center mt-4">
       
        <span className={`text-xs font-bold px-2 py-1 rounded border ${
          participante.nivel === 'Avanzado' 
            ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 dark:border-red-800' : 
          participante.nivel === 'Intermedio' 
            ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 dark:border-yellow-800' : 
            'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 dark:border-green-800'
        }`}>
          {participante.nivel}
        </span>

        {/* Botón Editar */}
        {user?.rol === "ADMIN" && (
          <button 
            onClick={() => navigate(`/editar/${participante.id}`)}
            className="text-xs bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
          >
            Editar
          </button>
        )}
      </div>
    </div>
  );
};