import { createContext } from "react";
import { Participante } from "../modelo/Participante";


interface ContextType {
  participantes: Participante[];
  participanteAEditar: Participante | null;
  getParticipantes: () => Promise<void>;
  agregar: (p: Participante) => Promise<void>;
  eliminar: (id: number) => Promise<void>;
  editar: (p: Participante) => Promise<void>;
  setParticipanteAEditar: (p: Participante | null) => void;
}

export const ParticipantesContext = createContext<ContextType>({} as ContextType);