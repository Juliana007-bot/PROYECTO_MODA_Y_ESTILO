import { useState } from 'react';
import { LogIn } from 'lucide-react';
import { User } from '../App';

// Mock users database
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Usuario Demo',
    email: 'usuario@demo.com',
    address: 'Calle Principal 123',
    role: 'Usuario'
  },
  {
    id: '2',
    name: 'Admin Demo',
    email: 'admin@demo.com',
    address: 'Avenida Admin 456',
    role: 'Administrador'
  }
];

interface LoginProps {
  onLogin: (user: User) => void;
  onSwitchToRegister: () => void;
}

export function Login({ onLogin, onSwitchToRegister }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock authentication
    const user = mockUsers.find(u => u.email === email);
    
    if (user && password) {
      onLogin(user);
    } else {
      setError('Credenciales inválidas');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border-4 border-purple-600">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-purple-600 p-4 rounded-full">
            <LogIn className="w-8 h-8 text-white" />
          </div>
        </div>
        
        <h2 className="text-center text-purple-900 mb-2">Bienvenido</h2>
        <p className="text-center text-purple-600 mb-6">Inicia sesión para continuar</p>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="bg-purple-50 p-4 rounded-lg mb-6 border border-purple-200">
          <p className="text-purple-900 mb-2">Usuarios de prueba:</p>
          <p className="text-purple-700">👤 Usuario: usuario@demo.com</p>
          <p className="text-purple-700">🔑 Admin: admin@demo.com</p>
          <p className="text-purple-600 mt-2">(Cualquier contraseña)</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-purple-900 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border-2 border-purple-300 rounded-lg focus:outline-none focus:border-purple-600 transition-colors"
              required
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-purple-900 mb-2">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-purple-300 rounded-lg focus:outline-none focus:border-purple-600 transition-colors"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Iniciar Sesión
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-purple-700">
            ¿No tienes cuenta?{' '}
            <button
              onClick={onSwitchToRegister}
              className="text-purple-600 hover:underline"
            >
              Regístrate
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
