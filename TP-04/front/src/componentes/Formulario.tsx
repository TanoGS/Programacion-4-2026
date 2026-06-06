import { useState, useContext } from 'react';
import { Participante } from '../modelo/Participante';
import { ParticipantesContext } from '../context/ParticipantesContext'; 


const estadoInicial = {
  nombre: '', email: '', edad: '18', pais: 'Argentina',
  modalidad: 'Presencial', tecnologias: [] as string[], nivel: 'Principiante', aceptaTerminos: false
};

export const Formulario = () => { 
  const [form, setForm] = useState(estadoInicial);
  
  // Consumimos el contexto para traer la función agregar
  const { agregar } = useContext(ParticipantesContext);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
   // El id no lo pasamos  porque será autogenerado por la Base de Datos
    const nuevoParticipante = new Participante(
      form.nombre, form.email, Number(form.edad), form.pais, 
      form.modalidad, form.tecnologias, form.nivel, form.aceptaTerminos
    );

    agregar(nuevoParticipante); // Usamos la función del contexto global
    setForm(estadoInicial);
  };

  const toggleTecnologia = (tech: string) => {
    const nuevasTech = form.tecnologias.includes(tech)
      ? form.tecnologias.filter(t => t !== tech)
      : [...form.tecnologias, tech];
    setForm({ ...form, tecnologias: nuevasTech });
  };

  return (
    <section className="bg-white p-6 rounded-xl shadow-lg mb-10">
      <h2 className="text-xl font-bold mb-4 border-b pb-2">Formulario de Inscripción</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div>
          <label className="block font-medium">Nombre Completo</label>
          <input type="text" required value={form.nombre} className="w-full border p-2 rounded mt-1" 
            onChange={e => setForm({...form, nombre: e.target.value})} />
        </div>

        <div>
          <label className="block font-medium">Email</label>
          <input type="email" required value={form.email} className="w-full border p-2 rounded mt-1" 
            onChange={e => setForm({...form, email: e.target.value})} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Edad</label>
            <input type="number" required value={form.edad} className="w-full border p-2 rounded mt-1" 
              onChange={e => setForm({...form, edad: e.target.value})} />
          </div>
          <div>
            <label className="block font-medium">País</label>
            <select value={form.pais} className="w-full border p-2 rounded mt-1" onChange={e => setForm({...form, pais: e.target.value})}>
              <option>Argentina</option><option>Chile</option><option>Uruguay</option><option>México</option><option>España</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1">Modalidad</label>
          <div className="flex gap-4 p-2 bg-gray-50 rounded">
            {['Presencial', 'Virtual', 'Híbrido'].map(m => (
              <label key={m} className="flex items-center gap-1">
                <input type="radio" name="mod" checked={form.modalidad === m} onChange={() => setForm({...form, modalidad: m})} /> {m}
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block font-medium mb-2">Tecnologías</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {['React', 'Angular', 'Vue', 'Node', 'Python', 'Java'].map(t => (
              <label key={t} className="flex items-center gap-2 border p-2 rounded hover:bg-blue-50 cursor-pointer">
                <input type="checkbox" checked={form.tecnologias.includes(t)} onChange={() => toggleTecnologia(t)} /> {t}
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
           <label className="block font-medium mb-1">Nivel de Experiencia</label>
           <select value={form.nivel} className="w-full md:w-1/2 border p-2 rounded mt-1" onChange={e => setForm({...form, nivel: e.target.value})}>
              <option>Principiante</option><option>Intermedio</option><option>Avanzado</option>
            </select>
        </div>

        <div className="md:col-span-2 flex items-center gap-2 mt-2">
          <input type="checkbox" required checked={form.aceptaTerminos} onChange={e => setForm({...form, aceptaTerminos: e.target.checked})} />
          <span className="text-sm">Acepto los términos y condiciones</span>
        </div>

        <div className="md:col-span-2 flex flex-col md:flex-row gap-4 mt-4">
          <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-md">
            REGISTRAR PARTICIPANTE
          </button>
          <button type="button" onClick={() => setForm(estadoInicial)} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-300 transition">
            LIMPIAR CAMPOS
          </button>
        </div>
      </form>
    </section>
  );
};