import { useState, useContext, useEffect, useRef, useId } from 'react';
import { Participante } from '../modelo/Participante';
import { ParticipantesContext } from '../context/ParticipantesContext'; 
// 1. Importamos el Custom Hook
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';

interface Props {
  onSuccess: () => void;
}

const estadoInicial = {
  nombre: '', email: '', edad: '18', pais: 'Argentina',
  modalidad: 'Presencial', tecnologias: [] as string[], nivel: 'Principiante', aceptaTerminos: false
};

export const Formulario = ({ onSuccess }: Props) => { 
  const [form, setForm] = useState(estadoInicial);
  const { agregar, editar, participanteAEditar, setParticipanteAEditar } = useContext(ParticipantesContext);

  const nombreInputRef = useRef<HTMLInputElement>(null);

  const nombreId = useId();
  const emailId = useId();
  const edadId = useId();
  const paisId = useId(); // Agregado para accesibilidad
  const terminosId = useId();

  // 2. Función para limpiar y cancelar (necesaria para el atajo)
  const limpiarFormulario = () => {
    setParticipanteAEditar(null);
    setForm(estadoInicial);
    // Volvemos a hacer foco en el primer input tras limpiar
    nombreInputRef.current?.focus();
  };

  // 3. Atajo de teclado: Ctrl + L
  useKeyboardShortcut('l', true, () => {
    limpiarFormulario();
  });

  useEffect(() => {
    nombreInputRef.current?.focus();
  }, []);
  
  useEffect(() => {
    if (participanteAEditar) {
      const timer = setTimeout(() => {
        setForm({
          nombre: participanteAEditar.nombre,
          email: participanteAEditar.email,
          edad: participanteAEditar.edad.toString(),
          pais: participanteAEditar.pais,
          modalidad: participanteAEditar.modalidad,
          tecnologias: participanteAEditar.tecnologias,
          nivel: participanteAEditar.nivel,
          aceptaTerminos: participanteAEditar.aceptaTerminos
        });
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [participanteAEditar]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const datosParticipante = new Participante(
      form.nombre, form.email, Number(form.edad), form.pais, 
      form.modalidad, form.tecnologias, form.nivel, form.aceptaTerminos
    );

    if (participanteAEditar) {
      datosParticipante.id = participanteAEditar.id;
      editar(datosParticipante);
      setParticipanteAEditar(null);
    } else {
      agregar(datosParticipante);
    }
    
    setForm(estadoInicial);
    onSuccess(); 
  };

  const toggleTecnologia = (tech: string) => {
    const nuevasTech = form.tecnologias.includes(tech)
      ? form.tecnologias.filter(t => t !== tech)
      : [...form.tecnologias, tech];
    setForm({ ...form, tecnologias: nuevasTech });
  };

  // ESTILOS BASE PARA INPUTS/SELECTS
  
  const inputClassName = "border p-2 rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 outline-none transition-colors";

  return (
   <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 mb-10 transition-colors duration-300 relative">
      
      {/* Botón visual para limpiar con atajo */}
      <button 
        type="button" 
        onClick={limpiarFormulario}
        className="absolute top-6 right-6 text-xs text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
        title="Limpiar formulario (Ctrl + L)"
      >
        Limpiar (Ctrl + L)
      </button>

      <h2 className="text-2xl font-bold mb-6 text-blue-900 dark:text-blue-400 border-b dark:border-gray-700 pb-2 transition-colors">
        {participanteAEditar ? 'Actualizar Datos' : 'Registro de Participantes'}
      </h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
       <div className="flex flex-col gap-1">
          <label htmlFor={nombreId} className="font-medium text-gray-700 dark:text-gray-300">Nombre Completo</label>
          <input 
            id={nombreId} 
            ref={nombreInputRef} 
            type="text" required value={form.nombre} 
            className={inputClassName}
            onChange={e => setForm({...form, nombre: e.target.value})} 
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={emailId} className="font-medium text-gray-700 dark:text-gray-300">Email</label>
          <input 
            id={emailId}
            type="email" required value={form.email} 
            className={inputClassName}
            onChange={e => setForm({...form, email: e.target.value})} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor={edadId} className="font-medium text-gray-700 dark:text-gray-300">Edad</label>
            <input 
              id={edadId}
              type="number" required value={form.edad} 
              className={inputClassName}
              onChange={e => setForm({...form, edad: e.target.value})} 
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor={paisId} className="font-medium text-gray-700 dark:text-gray-300">País</label>
            <select id={paisId} value={form.pais} className={inputClassName} onChange={e => setForm({...form, pais: e.target.value})}>
              <option>Argentina</option><option>Chile</option><option>Uruguay</option><option>México</option><option>España</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1 md:col-span-2">
          <label className="font-medium mb-1 text-gray-700 dark:text-gray-300">Modalidad</label>
          <div className="flex gap-4 p-2 bg-gray-50 dark:bg-gray-700/50 rounded border dark:border-gray-600 transition-colors">
            {['Presencial', 'Virtual', 'Híbrido'].map(m => (
              <label key={m} className="flex items-center gap-1 cursor-pointer">
                <input 
                  type="radio" 
                  name="mod" 
                  checked={form.modalidad === m} 
                  onChange={() => setForm({...form, modalidad: m})} 
                  className="text-blue-600 bg-gray-100 border-gray-300 dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                /> 
                <span className="dark:text-gray-300">{m}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="font-medium mb-2 block text-gray-700 dark:text-gray-300">Tecnologías</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {['React', 'Angular', 'Vue', 'Node', 'Python', 'Java'].map(t => (
              <label key={t} className="flex items-center gap-2 border dark:border-gray-600 p-2 rounded hover:bg-blue-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                <input 
                  type="checkbox" 
                  checked={form.tecnologias.includes(t)} 
                  onChange={() => toggleTecnologia(t)} 
                  className="rounded text-blue-600 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600"
                /> 
                <span className="dark:text-gray-300">{t}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
           <label className="font-medium mb-1 block text-gray-700 dark:text-gray-300">Nivel de Experiencia</label>
           <select value={form.nivel} className={`w-full md:w-1/2 ${inputClassName}`} onChange={e => setForm({...form, nivel: e.target.value})}>
              <option>Principiante</option><option>Intermedio</option><option>Avanzado</option>
            </select>
        </div>

      <div className="md:col-span-2 flex items-center gap-2 mt-2">
          <input 
            id={terminosId}
            type="checkbox" required checked={form.aceptaTerminos} 
            onChange={e => setForm({...form, aceptaTerminos: e.target.checked})} 
            className="rounded text-blue-600 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600"
          />
          <label htmlFor={terminosId} className="text-sm cursor-pointer text-gray-700 dark:text-gray-300">Acepto los términos y condiciones</label>
        </div>

        <div className="md:col-span-2 flex flex-col md:flex-row gap-4 mt-6">
          <button 
            type="submit" 
            className={`flex-1 py-3 rounded-lg font-bold transition shadow-md text-white ${
              participanteAEditar 
                ? 'bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600' 
                : 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600'
            }`}
          >
            {participanteAEditar ? 'ACTUALIZAR PARTICIPANTE' : 'REGISTRAR PARTICIPANTE'}
          </button>
          
          {participanteAEditar && (
            <button 
              type="button"
              onClick={limpiarFormulario} // Reutilizamos la función de limpiar
              className="px-6 py-3 bg-gray-400 text-white rounded-lg font-bold hover:bg-gray-500 dark:bg-gray-600 dark:hover:bg-gray-500 transition"
            >
              CANCELAR
            </button>
          )}
        </div>
      </form>
    </div>
  );
};