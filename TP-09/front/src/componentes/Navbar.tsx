import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import { useDarkMode } from '../hooks/useDarkMode';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth(); 
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/login'); 
  };

  const linkStyle = (path: string) => {
    return `hover:text-blue-300 transition font-medium ${location.pathname === path ? 'text-blue-300 border-b-2 border-blue-300 pb-1' : 'text-white'
      }`;
  };

  const [isDarkMode, toggleDarkMode] = useDarkMode();

  return (
    <nav className="bg-blue-900 text-white shadow-md mb-6">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex justify-between items-center h-16">

          <Link to="/" className="text-xl font-bold tracking-wider bg-blue-500 px-3 py-1 rounded" onClick={closeMenu}>
            App
          </Link>

          <Link to="/cursos" className={linkStyle('/cursos')}>Cursos</Link>


          {/* Menú Escritorio */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={linkStyle('/')}>Participantes</Link>

            {/* Solo mostramos "Nuevo Registro" si el usuario es ADMIN  */}
            {user?.rol === 'ADMIN' && (
              <Link to="/nuevo" className={linkStyle('/nuevo')}>Nuevo Registro</Link>
            )}

           
            {user && (
              <div className="flex items-center gap-4 ml-4 border-l border-blue-700 pl-6">
                <span className="text-sm text-blue-200">Hola, <b>{user.username}</b> ({user.rol})</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded transition"
                >
                  Cerrar Sesión
                </button>
              </div>
            )}
          </div>

          {/* Botón Burger (Móvil) */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-white hover:text-blue-300 transition">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          <button onClick={toggleDarkMode} className="text-xl bg-grey hover:bg-black text-white px-3 py-1 rounded transition">
            {isDarkMode ? 'Off' : 'On'}
          </button>

          

        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {isOpen && (
        <div className="md:hidden bg-blue-800 border-t border-blue-700">
          <div className="flex flex-col px-4 pt-2 pb-4 space-y-3">
            {user && <span className="text-xs text-blue-200 px-3 italic">Usuario: {user.username}</span>}

            <Link to="/" onClick={closeMenu} className="block px-3 py-2 hover:bg-blue-700 rounded">Participantes</Link>

            {user?.rol === 'ADMIN' && (
              <Link to="/nuevo" onClick={closeMenu} className="block px-3 py-2 hover:bg-blue-700 rounded">Nuevo Registro</Link>
            )}

            {user && (
              <button
                onClick={handleLogout}
                className="block w-full text-left px-3 py-2 text-red-300 hover:bg-red-900/30 rounded"
              >
                Cerrar Sesión [cite: 341]
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}