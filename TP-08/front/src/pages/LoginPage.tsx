import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      // Hacemos la petición real al endpoint de login
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (response.ok) {
        // Si el login es exitoso, el backend nos devuelve el usuario y el token
        login({
          username: data.username,
          rol: data.rol,
          token: data.token // Guardamos el token JWT real
        });
        navigate('/'); // Redirigimos al inicio
      } else {
        // Si falla (credenciales incorrectas), mostramos el error del backend
        setError(data.error || 'Error al iniciar sesión');
      }
    } catch (err) {
      console.error("Error en la petición:", err); // Ahora sí usamos la variable
      setError('Error de conexión con el servidor. Verifica que el backend esté corriendo.');
    }
  };

  return (
    <div className="flex items-center justify-center mt-20">
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
          Iniciar Sesión - Registro de Participantes
        </h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block font-medium mb-1 text-gray-700">Usuario</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border p-3 rounded focus:ring-2 focus:ring-blue-400 outline-none"
              required 
            />
          </div>

          <div>
            <label className="block font-medium mb-1 text-gray-700">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-3 rounded focus:ring-2 focus:ring-blue-400 outline-none"
              required 
            />
          </div>

          {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}

          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white font-bold py-3 rounded hover:bg-blue-700 transition mt-4"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}