import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Coffee } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      setError('');
    } else {
      setError('Usuário ou senha inválidos.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4">
      <div className="mb-8 flex flex-col items-center">
        <div className="w-20 h-20 bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-primary-600/30 mb-4 transform rotate-3">
          <Coffee size={40} />
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tight">Aromas Café</h1>
        <p className="text-gray-400 mt-2">Sistema de Gestão</p>
      </div>

      <div className="bg-gray-900 w-full max-w-md p-8 rounded-2xl border border-gray-800 shadow-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-500 text-sm p-3 rounded-lg text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Usuário</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
              placeholder="Digite seu usuário"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">Senha</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
              placeholder="Digite sua senha"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-900/40 transition-all transform active:scale-95"
          >
            Entrar no Sistema
          </button>
        </form>
      </div>
      
      <p className="mt-8 text-gray-600 text-xs">v1.2 &bull; Aromas Café PDV</p>
    </div>
  );
};

export default Login;