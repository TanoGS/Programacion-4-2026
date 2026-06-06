import { createContext, useState, useEffect, type ReactNode } from "react";
import { Participante } from "../modelo/Participante";

interface ContextType {
  participantes: Participante[];
  agregar: (p: Participante) => void;
  eliminar: (id: number) => void;
  resetear: () => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const ParticipantesContext = createContext<ContextType>({} as ContextType);

export const ParticipantesProvider = ({ children }: { children: ReactNode }) => {
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const API_URL = "http://localhost:3000/participantes";

  // 1. useEffect limpio: Usamos promesas (.then) para que el linter vea claramente la asincronía
  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => setParticipantes(data))
      .catch((error) => console.error("Error al obtener participantes:", error));
  }, []);

  // 2. POST: Guardamos en BD y actualizamos el estado local
  const agregar = async (p: Participante) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p)
      });
      
      if (response.ok) {
        const result = await response.json();
        // Tomamos el participante que enviamos y le sumamos el ID real que nos devolvió el Backend
        const nuevoParticipanteConId = { ...p, id: result.participante.id };
        
        // Actualizamos el estado agregando el nuevo sin tener que volver a consultar toda la BD
        setParticipantes((prev) => [...prev, nuevoParticipanteConId]);
      }
    } catch (error) {
      console.error("Error al agregar:", error);
    }
  };

  // 3. DELETE: Borramos en BD y filtramos el estado local
  const eliminar = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        // Filtramos el participante eliminado del estado actual sin volver a consultar a la BD
        setParticipantes((prev) => prev.filter((participante) => participante.id !== id));
      }
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  const resetear = () => {
    setParticipantes([]);
  };

  return (
    <ParticipantesContext.Provider value={{ participantes, agregar, eliminar, resetear }}>
      {children}
    </ParticipantesContext.Provider>
  );
};