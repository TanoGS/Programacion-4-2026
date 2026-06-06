import { Participante } from "../modelo/Participante";

// Definición de los tipos de acciones según el TP [cite: 66-72]
export type Action =
  | { type: "GET_PARTICIPANTES"; payload: Participante[] }
  | { type: "AGREGAR"; payload: Participante }
  | { type: "ELIMINAR"; payload: number }
  | { type: "RESET"; payload: Participante[] }
  | { type: "EDITAR"; payload: Participante }
  | { type: "SET"; payload: Participante[] };

export const participantesReducer = (state: Participante[], action: Action): Participante[] => {
  switch (action.type) {
    case "GET_PARTICIPANTES":
    case "SET":
      return action.payload; // Reemplaza el estado con los datos del servidor [cite: 67, 72]

    case "AGREGAR":
      return [...state, action.payload]; // Añade un nuevo participante [cite: 68]

    case "ELIMINAR":
      return state.filter(p => p.id !== action.payload); // Filtra por ID [cite: 69]

    case "EDITAR":
      return state.map(p => p.id === action.payload.id ? action.payload : p); // Actualiza el coincidente [cite: 71]

    case "RESET":
      return []; // Limpia la lista [cite: 70]

    default:
      return state;
  }
};