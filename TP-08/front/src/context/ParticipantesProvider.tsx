import { useState, useReducer, useEffect, type ReactNode } from "react";
import { Participante } from "../modelo/Participante";
import { participantesReducer } from "../reducers/participantesReducer";
import { ParticipantesContext } from "./ParticipantesContext";
import { useAuth } from "./AuthProvider"; // 1. Importamos el hook de autenticación

export const ParticipantesProvider = ({ children }: { children: ReactNode }) => {
  const [participantes, dispatch] = useReducer(participantesReducer, []);
  const [participanteAEditar, setParticipanteAEditar] = useState<Participante | null>(null);
  
  // 2. Extraemos el usuario (y su token) del contexto de autenticación
  const { user } = useAuth();
  
  const API_URL = "http://localhost:3000/participantes";

  // Función auxiliar para generar las cabeceras con el JWT
  const getHeaders = () => {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${user?.token}` // Inyectamos el Token JWT aquí
    };
  };

  const getParticipantes = async () => {
    // Si no hay token, no intentamos hacer la petición para evitar el 401
    if (!user?.token) return; 

    try {
      const res = await fetch(API_URL, {
        headers: { 'Authorization': `Bearer ${user.token}` } // GET no lleva Content-Type
      });
      const data = await res.json();
      
      // Validación extra para evitar el error de ".map is not a function"
      if (Array.isArray(data)) {
        dispatch({ type: "GET_PARTICIPANTES", payload: data });
      }
    } catch (error) {
      console.error("Error al obtener participantes:", error);
    }
  };

  // Se vuelve a ejecutar si el usuario inicia o cierra sesión
  useEffect(() => { 
    getParticipantes(); 
  }, [user?.token]);

  const agregar = async (p: Participante) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: getHeaders(), // Usamos la función auxiliar
      body: JSON.stringify(p)
    });
    if (res.ok) {
      const result = await res.json();
      dispatch({ type: "AGREGAR", payload: { ...p, id: result.participante.id } });
    } else {
      console.error("Error de permisos al agregar");
    }
  };

  const editar = async (p: Participante) => {
    const res = await fetch(`${API_URL}/${p.id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(p)
    });
    if (res.ok) {
      dispatch({ type: "EDITAR", payload: p });
    }
  };

  const eliminar = async (id: number) => {
    const res = await fetch(`${API_URL}/${id}`, { 
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${user?.token}` }
    });
    if (res.ok) {
        dispatch({ type: "ELIMINAR", payload: id });
    }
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