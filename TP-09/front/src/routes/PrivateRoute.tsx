import { Navigate } from 'react-router-dom';
import type { JSX } from 'react/jsx-dev-runtime';
import { useAuth } from '../context/AuthProvider';
import { type Rol } from '../context/AuthContext';

interface Props {
  children: JSX.Element;
  rolRequerido?: Rol; // Hacemos el rol opcional para rutas que solo piden estar logueado
}

export default function PrivateRoute({ children, rolRequerido }: Props) {
  const { user } = useAuth();

  // Si no hay usuario, lo mandamos al login [cite: 323, 324]
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Si la ruta exige un rol específico y el usuario no lo tiene, lo mandamos al inicio [cite: 326, 327]
  if (rolRequerido && user.rol !== rolRequerido) {
    return <Navigate to="/lista" />;
  }

  // Si pasa todas las pruebas, renderizamos el componente [cite: 329]
  return children;
}