// Interfaz para agrupar los filtros y mantener el código limpio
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
  
  const limpiarFiltros = () => {
    setFiltros({ nombre: '', modalidad: 'Todas', nivel: 'Todos' });
  };

  return (
    <section className="mb-6 bg-blue-50 p-6 rounded-xl shadow-sm border border-blue-100">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        
        <div className="flex flex-col gap-1 md:col-span-2">
          <label className="text-sm font-bold text-blue-800">Buscar por nombre</label>
          <input 
            type="text" 
            placeholder="Ej: Juan Pérez..." 
            value={filtros.nombre}
            className="border p-2 rounded-lg bg-white"
            onChange={e => setFiltros({ ...filtros, nombre: e.target.value })} 
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-bold text-blue-800">Modalidad</label>
          <select 
            value={filtros.modalidad}
            className="border p-2 rounded-lg bg-white"
            onChange={e => setFiltros({ ...filtros, modalidad: e.target.value })}
          >
            <option value="Todas">Todas</option>
            <option value="Presencial">Presencial</option>
            <option value="Virtual">Virtual</option>
            <option value="Híbrido">Híbrido</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-bold text-blue-800">Nivel</label>
          <select 
            value={filtros.nivel}
            className="border p-2 rounded-lg bg-white"
            onChange={e => setFiltros({ ...filtros, nivel: e.target.value })}
          >
            <option value="Todos">Todos</option>
            <option value="Principiante">Principiante</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>
        </div>
      </div>
      
      {/* Nuevo botón requerido */}
      <div className="mt-4 flex justify-end">
        <button 
          onClick={limpiarFiltros}
          className="text-sm text-blue-600 hover:text-blue-800 underline font-semibold"
        >
          Limpiar filtros
        </button>
      </div>
    </section>
  );
};