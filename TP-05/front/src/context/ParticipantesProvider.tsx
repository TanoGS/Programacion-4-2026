import { useState, useReducer, useEffect, type ReactNode } from "react";
import { Participante } from "../modelo/Participante";
import { participantesReducer } from "../reducers/participantesReducer";
import { ParticipantesContext } from "./ParticipantesContext"; // Importamos la base

export const ParticipantesProvider = ({ children }: { children: ReactNode }) => {
  const [participantes, dispatch] = useReducer(participantesReducer, []);
  const [participanteAEditar, setParticipanteAEditar] = useState<Participante | null>(null);
  const API_URL = "http://localhost:3000/participantes";

  // Lógica para cargar participantes [cite: 67]
  const getParticipantes = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      dispatch({ type: "GET_PARTICIPANTES", payload: data });
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => { getParticipantes(); }, []);

  // Función para agregar (POST) [cite: 68]
  const agregar = async (p: Participante) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p)
    });
    if (res.ok) {
      const result = await res.json();
      dispatch({ type: "AGREGAR", payload: { ...p, id: result.participante.id } });
    }
  };

  // Función para editar (PUT) [cite: 71, 73]
  const editar = async (p: Participante) => {
    const res = await fetch(`${API_URL}/${p.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p)
    });
    if (res.ok) {
      dispatch({ type: "EDITAR", payload: p });
    }
  };

  // Función para eliminar (DELETE) [cite: 69]
  const eliminar = async (id: number) => {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (res.ok) dispatch({ type: "ELIMINAR", payload: id });
  };

  return (
    <ParticipantesContext.Provider value={{ 
      participantes, 
      participanteAEditar,
      getParticipantes, 
      agregar, 
      eliminar, 
      editar,
      setParticipanteAEditar 
    }}>
      {children}
    </ParticipantesContext.Provider>
  );
};