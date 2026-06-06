/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from 'react'
import type { Participante } from './types'

function App() {
  // --- ESTADOS ---
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [filtroNombre, setFiltroNombre] = useState('');
  const [filtroNivel, setFiltroNivel] = useState('Todos');
  const [filtroModalidad, setFiltroModalidad] = useState('Todas');
  const [form, setForm] = useState({
    nombre: '', email: '', edad: 18, pais: 'Argentina',
    modalidad: 'Presencial', tecnologias: [] as string[], nivel: 'Principiante', aceptaTerminos: false
  });
  const estadoInicialForm = {
  nombre: '',
  email: '',
  edad: 18,
  pais: 'Argentina',
  modalidad: 'Presencial',
  tecnologias: [] as string[],
  nivel: 'Principiante',
  aceptaTerminos: false
};

  // --- FUNCIONES ---
  const agregarParticipante = (e: React.FormEvent) => {
    e.preventDefault();
    const nuevo: Participante = { ...form, id: Date.now() };
    setParticipantes([...participantes, nuevo]);
    alert("¡Registro exitoso!"); 
  };

  const toggleTecnologia = (tech: string) => {
    const nuevasTech = form.tecnologias.includes(tech)
      ? form.tecnologias.filter(t => t !== tech)
      : [...form.tecnologias, tech];
    setForm({ ...form, tecnologias: nuevasTech });
  };

  // Filtrado
  const filtrados = participantes.filter(p => {
    const coincideNombre = p.nombre.toLowerCase().includes(filtroNombre.toLowerCase());
    const coincideNivel = filtroNivel === 'Todos' || p.nivel === filtroNivel;
    const coincideModalidad = filtroModalidad === 'Todas' || p.modalidad === filtroModalidad;
    
    return coincideNombre && coincideNivel && coincideModalidad;
  });


  const limpiarFormulario = () => {
    setForm(estadoInicialForm);

  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-2 uppercase text-blue-800">Sistema de Registro de Eventos Tecnológicos</h1>
      <p className="text-center mb-8 font-semibold">Participantes registrados: {participantes.length}</p>

      {/* SECCIÓN 1: FORMULARIO */}
      <section className="bg-white p-6 rounded-xl shadow-lg mb-10">
        <h2 className="text-xl font-bold mb-4 border-b pb-2">Formulario de Inscripción</h2>
        <form onSubmit={agregarParticipante} className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="block font-medium">Nombre Completo</label>         
            <input  value={form.nombre} type="text" required className="w-full border p-2 rounded mt-1"
              onChange={e => setForm({ ...form, nombre: e.target.value })} />
          </div>

          <div>
            <label className="block font-medium">Email</label>
            <input  value={form.email} type="email" required className="w-full border p-2 rounded mt-1"
              onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-medium">Edad</label>
              <input value={form.edad} type="number" className="w-full border p-2 rounded mt-1"
                onChange={e => setForm({ ...form, edad: Number(e.target.value) })} />
            </div>
            <div>
              <label className="block font-medium">País</label>
              <select className="w-full border p-2 rounded mt-1" value={form.pais} onChange={e => setForm({ ...form, pais: e.target.value })}>
                <option>Argentina</option><option>Chile</option><option>Uruguay</option><option>México</option><option>España</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Modalidad</label>
            <div className="flex gap-4 p-2 bg-gray-50 rounded">
              {['Presencial', 'Virtual', 'Híbrido'].map(m => (
                <label key={m} className="flex items-center gap-1">
                  <input type="radio" name="mod" checked={form.modalidad === m} onChange={() => setForm({ ...form, modalidad: m })} /> {m}
                </label>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block font-medium mb-2">Tecnologías Conocidas</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {['React', 'Angular', 'Vue', 'Node', 'Python', 'Java'].map(t => (
                <label key={t} className="flex items-center gap-2 border p-2 rounded hover:bg-blue-50 cursor-pointer">
                  <input value={form.tecnologias} type="checkbox" onChange={() => toggleTecnologia(t)} /> {t}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block font-medium">Nivel</label>
            <select className="w-full border p-2 rounded mt-1" onChange={e => setForm({ ...form, nivel: e.target.value })}>
              <option>Principiante</option><option>Intermedio</option><option>Avanzado</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-center gap-2">
            <input type="checkbox" required onChange={e => setForm({ ...form, aceptaTerminos: e.target.checked })} />
            <span className="text-sm">Acepto los términos y condiciones del evento</span>
          </div>

          <button className="md:col-span-2 w-80 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-md">           
            REGISTRAR PARTICIPANTE
          </button>

          <button
            type="button" // IMPORTANTE: type="button" para que no envíe el formulario
            onClick={limpiarFormulario}
            className="flex-1 w-80 bg-gray-200 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-300 transition">
            LIMPIAR CAMPOS
          </button>

        </form>
      </section>



      {/* SECCIÓN 2: FILTROS */}
      <section className="mb-8 bg-blue-50 p-6 rounded-xl shadow-sm border border-blue-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">

          {/* Filtro por Nombre */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-blue-800">Buscar por nombre</label>
            <input
              type="text"
              placeholder="Ej: Juan Pérez..."
              className="border p-2 rounded-lg bg-white focus:ring-2 focus:ring-blue-400 outline-none"
              onChange={e => setFiltroNombre(e.target.value)}
            />
          </div>

          {/* Filtro por Modalidad */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-blue-800">Modalidad</label>
            <select
              className="border p-2 rounded-lg bg-white"
              onChange={e => setFiltroModalidad(e.target.value)}
            >
              <option value="Todas">Todas las modalidades</option>
              <option value="Presencial">Presencial</option>
              <option value="Virtual">Virtual</option>
              <option value="Híbrido">Híbrido</option>
            </select>
          </div>

          {/* Filtro por Nivel */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-blue-800">Nivel de experiencia</label>
            <select
              className="border p-2 rounded-lg bg-white"
              onChange={e => setFiltroNivel(e.target.value)}
            >
              <option value="Todos">Todos los niveles</option>
              <option value="Principiante">Principiante</option>
              <option value="Intermedio">Intermedio</option>
              <option value="Avanzado">Avanzado</option>
            </select>
          </div>

        </div>

        {/* Contador de resultados filtrados */}
        <p className="mt-4 text-xs text-gray-500 italic">
          Mostrando {filtrados.length} resultados de {participantes.length} registros totales.
        </p>
      </section>



      {/* SECCIÓN 3: LISTA ( GRID ) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtrados.map(p => (
          <div key={p.id} className="bg-white p-5 rounded-xl shadow border-t-4 border-blue-500 hover:shadow-xl transition relative group">
            <button onClick={() => setParticipantes(participantes.filter(x => x.id !== p.id))}
              className="absolute top-2 right-2 text-red-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition">Eliminar</button>
            <h3 className="text-xl font-bold text-gray-800">{p.nombre}</h3>
            <p className="text-sm text-gray-500 mb-2">{p.pais} • {p.modalidad}</p>
            <div className="flex flex-wrap gap-1 mb-3">
              {p.tecnologias.map(t => <span key={t} className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded-full">{t}</span>)}
            </div>
            <div className="flex justify-between items-center mt-4">
              <span className={`text-xs font-bold px-2 py-1 rounded ${p.nivel === 'Avanzado' ? 'bg-red-100 text-red-700' : p.nivel === 'Intermedio' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                {p.nivel}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>

  );
}

export default App;