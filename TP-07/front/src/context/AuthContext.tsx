import { createContext } from 'react';

// Definimos los roles permitidos [cite: 307]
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