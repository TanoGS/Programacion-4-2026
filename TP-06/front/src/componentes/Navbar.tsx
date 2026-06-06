import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  // Estado para controlar si el menú hamburguesa está abierto en móviles
  const [isOpen, setIsOpen] = useState(false);
  
  // useLocation nos sirve para saber en qué ruta estamos y pintar el enlace activo
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Función para cerrar el menú al hacer clic en un enlace (útil en celulares)
  const closeMenu = () => {
    setIsOpen(false);
  };

  // Función auxiliar para dar estilo al enlace activo
  const linkStyle = (path: string) => {
    return `hover:text-blue-300 transition font-medium ${
      location.pathname === path ? 'text-blue-300 border-b-2 border-blue-300 pb-1' : 'text-white'
    }`;
  };

  return (
    <nav className="bg-blue-900 text-white shadow-md mb-6">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo / Título */}
          <Link to="/" className="text-xl font-bold tracking-wider" onClick={closeMenu}>
           App
          </Link>

          {/* Menú para Escritorio (Desktop) */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className={linkStyle('/')}>
              Participantes
            </Link>
            <Link to="/nuevo" className={linkStyle('/nuevo')}>
              Nuevo Registro
            </Link>
          </div>

          {/* Botón Menú Hamburguesa (Solo Móviles) */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleMenu} 
              className="focus:outline-none text-white hover:text-blue-300 transition"
              aria-label="Abrir menú"
            >
              {/* Dibujamos el ícono con SVG: 3 rayitas si está cerrado, una 'X' si está abierto */}
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Menú Desplegable para Móviles */}
      {isOpen && (
        <div className="md:hidden bg-blue-800 border-t border-blue-700 animate-fade-in-down">
          <div className="flex flex-col px-4 pt-2 pb-4 space-y-3">
            <Link 
              to="/" 
              onClick={closeMenu} 
              className={`block px-3 py-2 rounded-md ${location.pathname === '/' ? 'bg-blue-700 font-bold' : 'hover:bg-blue-700'}`}
            >
              Lista de Participantes
            </Link>
            <Link 
              to="/nuevo" 
              onClick={closeMenu} 
              className={`block px-3 py-2 rounded-md ${location.pathname === '/nuevo' ? 'bg-blue-700 font-bold' : 'hover:bg-blue-700'}`}
            >
              Nuevo Registro
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}