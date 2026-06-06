import { createContext } from 'react';


export type Rol = "ADMIN" | "CONSULTA";

// Interfaz para el usuario
export interface User {
  username: string;
  rol: Rol;
  token: string;
}

interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
}

// Exportamos solo el objeto Context [cite: 317]
export const AuthContext = createContext<AuthContextType>({} as AuthContextType);