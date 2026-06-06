import { useRef } from 'react';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';

export interface FiltrosState {
  nombre: string;
  modalidad: string;
  nivel: string;
}

interface Props {
  filtros: FiltrosState;
  setFiltros: (filtros: FiltrosState) => void;
}

export const Filtros = ({ filtros, setFiltros }: Props) => {
  const buscadorRef = useRef<HTMLInputElement>(null);

  useKeyboardShortcut('f', true, () => {
    buscadorRef.current?.focus();
  });

  const limpiarFiltros = () => {
    setFiltros({ nombre: '', modalidad: 'Todas', nivel: 'Todos' });
  };

  useKeyboardShortcut('l', true, () => {
    limpiarFiltros();
  });

  return (
   <section className="mb-6 bg-blue-50 dark:bg-gray-800 text-gray-800 dark:text-white p-6 rounded-xl shadow-sm border border-blue-100 dark:border-gray-700 transition-colors duration-300">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        
        <div className="flex flex-col gap-1">
        
          <label className="text-sm font-bold text-blue-800 dark:text-blue-300 transition-colors">
            Buscar por nombre <span className="font-normal text-xs text-gray-500 dark:text-gray-400">(Ctrl + F)</span>
          </label>
         
          <input 
            ref={buscadorRef}
            type="text" 
            placeholder="Ej: Juan..." 
            value={filtros.nombre}
            className="border p-2 rounded-lg bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 dark:text-white dark:placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-400 transition-colors"
            onChange={e => setFiltros({ ...filtros, nombre: e.target.value })} 
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-bold text-blue-800 dark:text-blue-300 transition-colors">Modalidad</label>
          <select 
            value={filtros.modalidad}
            className="border p-2 rounded-lg bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 dark:text-white outline-none focus:ring-2 focus:ring-blue-400 transition-colors"
            onChange={e => setFiltros({ ...filtros, modalidad: e.target.value })}
          >
            <option value="Todas">Todas</option>
            <option value="Presencial">Presencial</option>
            <option value="Virtual">Virtual</option>
            <option value="Híbrido">Híbrido</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-bold text-blue-800 dark:text-blue-300 transition-colors">Nivel</label>
          <select 
            value={filtros.nivel}
            className="border p-2 rounded-lg bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 dark:text-white outline-none focus:ring-2 focus:ring-blue-400 transition-colors"
            onChange={e => setFiltros({ ...filtros, nivel: e.target.value })}
          >
            <option value="Todos">Todos</option>
            <option value="Principiante">Principiante</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>
        </div>
      </div>
      
      <div className="mt-4 flex justify-end">
       
        <button 
          onClick={limpiarFiltros}
          className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline font-semibold transition-colors"
        >
          Limpiar filtros <span className="font-normal text-xs text-gray-500 dark:text-gray-400">(Ctrl + L)</span>
        </button>
      </div>
    </section>
  );
};