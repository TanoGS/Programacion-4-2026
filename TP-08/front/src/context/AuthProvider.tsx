import { useState, type ReactNode, useContext } from 'react';
import { AuthContext, type User } from './AuthContext';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Inicialización perezosa: le pasamos una función a useState en lugar de un valor directo.
  // React ejecutará esto UNA SOLA VEZ al iniciar la app.
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('authUser');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  
const login = (userData: User) => {
  setUser(userData); // useLocalStorage ya guarda en el disco 
};

const logout = () => {
  setUser(null); // useLocalStorage elimina/limpia el valor
};

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);