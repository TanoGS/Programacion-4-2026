import { createContext } from "react";
import { Participante } from "../modelo/Participante";

// Definimos qué funciones y datos expondrá nuestro contexto [cite: 13, 16]
interface ContextType {
  participantes: Participante[];
  participanteAEditar: Participante | null;
  getParticipantes: () => Promise<void>;
  agregar: (p: Participante) => Promise<void>;
  eliminar: (id: number) => Promise<void>;
  editar: (p: Participante) => Promise<void>;
  setParticipanteAEditar: (p: Participante | null) => void;
}

// Exportamos solo el objeto Context [cite: 51]
export const ParticipantesContext = createContext<ContextType>({} as ContextType);