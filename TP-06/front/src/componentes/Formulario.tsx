import { useState, useContext, useEffect } from 'react';
import { Participante } from '../modelo/Participante';
import { ParticipantesContext } from '../context/ParticipantesContext'; 

// 1. Definimos la interfaz para que TypeScript sepa que recibimos onSuccess
interface Props {
  onSuccess: () => void;
}

const estadoInicial = {
  nombre: '', email: '', edad: '18', pais: 'Argentina',
  modalidad: 'Presencial', tecnologias: [] as string[], nivel: 'Principiante', aceptaTerminos: false
};

// 2. Desestructuramos onSuccess indicando que es de tipo Props
export const Formulario = ({ onSuccess }: Props) => { 
  const [form, setForm] = useState(estadoInicial);
  const { agregar, editar, participanteAEditar, setParticipanteAEditar } = useContext(ParticipantesContext);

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
    
    // 3. Ejecutamos la navegación tras guardar [cite: 284]
    onSuccess(); 
  };

  const toggleTecnologia = (tech: string) => {
    const nuevasTech = form.tecnologias.includes(tech)
      ? form.tecnologias.filter(t => t !== tech)
      : [...form.tecnologias, tech];
    setForm({ ...form, tecnologias: nuevasTech });
  };

  const cancelarEdicion = () => {
    setParticipanteAEditar(null);
    setForm(estadoInicial);
  };

  // 4. ESTE es el return que TypeScript pedía (el JSX real del componente)
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-10">
      <h2 className="text-2xl font-bold mb-6 text-blue-900 border-b pb-2">
        {participanteAEditar ? 'Actualizar Datos' : 'Registro de Participantes'}
      </h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="flex flex-col gap-1">
          <label className="font-medium">Nombre Completo</label>
          <input type="text" required value={form.nombre} className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" 
            onChange={e => setForm({...form, nombre: e.target.value})} />
        </div>

        <div className="flex flex-col gap-1">
          <label className="font-medium">Email</label>
          <input type="email" required value={form.email} className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" 
            onChange={e => setForm({...form, email: e.target.value})} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="font-medium">Edad</label>
            <input type="number" required value={form.edad} className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" 
              onChange={e => setForm({...form, edad: e.target.value})} />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-medium">País</label>
            <select value={form.pais} className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" onChange={e => setForm({...form, pais: e.target.value})}>
              <option>Argentina</option><option>Chile</option><option>Uruguay</option><option>México</option><option>España</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1 md:col-span-2">
          <label className="font-medium mb-1">Modalidad</label>
          <div className="flex gap-4 p-2 bg-gray-50 rounded">
            {['Presencial', 'Virtual', 'Híbrido'].map(m => (
              <label key={m} className="flex items-center gap-1">
                <input type="radio" name="mod" checked={form.modalidad === m} onChange={() => setForm({...form, modalidad: m})} /> {m}
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="font-medium mb-2 block">Tecnologías</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {['React', 'Angular', 'Vue', 'Node', 'Python', 'Java'].map(t => (
              <label key={t} className="flex items-center gap-2 border p-2 rounded hover:bg-blue-50 cursor-pointer">
                <input type="checkbox" checked={form.tecnologias.includes(t)} onChange={() => toggleTecnologia(t)} /> {t}
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
           <label className="font-medium mb-1 block">Nivel de Experiencia</label>
           <select value={form.nivel} className="w-full md:w-1/2 border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" onChange={e => setForm({...form, nivel: e.target.value})}>
              <option>Principiante</option><option>Intermedio</option><option>Avanzado</option>
            </select>
        </div>

        <div className="md:col-span-2 flex items-center gap-2 mt-2">
          <input type="checkbox" required checked={form.aceptaTerminos} onChange={e => setForm({...form, aceptaTerminos: e.target.checked})} />
          <span className="text-sm">Acepto los términos y condiciones</span>
        </div>

        <div className="md:col-span-2 flex flex-col md:flex-row gap-4 mt-6">
          <button 
            type="submit" 
            className={`flex-1 py-3 rounded-lg font-bold transition shadow-md text-white ${
              participanteAEditar ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {participanteAEditar ? 'ACTUALIZAR PARTICIPANTE' : 'REGISTRAR PARTICIPANTE'}
          </button>
          
          {participanteAEditar && (
            <button 
              type="button"
              onClick={cancelarEdicion}
              className="px-6 py-3 bg-gray-400 text-white rounded-lg font-bold hover:bg-gray-500 transition"
            >
              CANCELAR
            </button>
          )}
        </div>
      </form>
    </div>
  );
};