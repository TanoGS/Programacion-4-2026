import { Routes, Route, Navigate } from "react-router-dom";
import ListaPage from "./pages/ListaPage";
import FormularioPage from "./pages/FormularioPage";
import EditarPage from "./pages/EditarPage";
import LoginPage from "./pages/LoginPage";
import Navbar from "./componentes/Navbar"; 
import PrivateRoute from "./routes/PrivateRoute";
import CursosPage from "./pages/CursosPage";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar /> 
      
      <main className="container mx-auto p-4 max-w-5xl">
        <Routes>
          {/* Ruta Pública */}
          <Route path="/login" element={<LoginPage />} />

          {/* Ruta Privada General (Solo requiere estar logueado) */}
          <Route path="/" element={
            <PrivateRoute>
              <ListaPage />
            </PrivateRoute>
          } />

          {/* Rutas Privadas Restringidas (Requieren rol ADMIN) */}
          <Route path="/nuevo" element={
            <PrivateRoute rolRequerido="ADMIN">
              <FormularioPage />
            </PrivateRoute>
          } />

          <Route path="/editar/:id" element={
            <PrivateRoute rolRequerido="ADMIN">
              <EditarPage />
            </PrivateRoute>
          } />

          <Route path="/cursos" element={<CursosPage />} />

          {/* Redirección por defecto si la ruta no existe */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}