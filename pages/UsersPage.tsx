import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { UserRole } from '../types';
import { Plus, Trash2, Shield, User as UserIcon, X } from 'lucide-react';

const UsersPage: React.FC = () => {
  const { users, addUser, deleteUser, currentUser } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('OPERATOR');

  const openModal = () => {
    setName('');
    setUsername('');
    setPassword('');
    setRole('OPERATOR');
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!name || !username || !password) return;
    
    addUser({
      name,
      username,
      password,
      role
    });
    setIsModalOpen(false);
  };

  const handleDelete = (id: string, userName: string) => {
    if (id === currentUser?.id) {
      alert("Você não pode excluir seu próprio usuário.");
      return;
    }
    if (confirm(`Tem certeza que deseja excluir o usuário "${userName}"?`)) {
      deleteUser(id);
    }
  };

  return (
    <div className="flex-1 bg-gray-900 p-8 h-screen overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Shield className="text-primary-500" size={32} />
          Gerenciar Usuários
        </h1>
        <button 
          onClick={openModal}
          className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors"
        >
          <Plus size={20} /> Novo Usuário
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-gray-400 uppercase text-xs font-bold">
            <tr>
              <th className="p-4">Nome</th>
              <th className="p-4">Usuário</th>
              <th className="p-4">Função</th>
              <th className="p-4 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-750 transition-colors">
                <td className="p-4 text-white font-medium flex items-center gap-2">
                  <div className={`p-1 rounded-full ${u.role === 'ADMIN' ? 'bg-primary-500/20 text-primary-500' : 'bg-gray-600/20 text-gray-400'}`}>
                    <UserIcon size={16} />
                  </div>
                  {u.name}
                </td>
                <td className="p-4 text-gray-300">{u.username}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                    u.role === 'ADMIN' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {u.role === 'ADMIN' ? 'Administrador' : 'Operador'}
                  </span>
                </td>
                <td className="p-4 text-right">
                  {u.id !== currentUser?.id && (
                    <button 
                      onClick={() => handleDelete(u.id, u.name)}
                      className="text-gray-400 hover:text-red-500 p-2"
                      title="Excluir"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-gray-800 w-full max-w-md rounded-2xl p-6 border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Novo Usuário</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 block mb-1">Nome Completo</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 block mb-1">Usuário (Login)</label>
                <input 
                  type="text" 
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 block mb-1">Senha</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500"
                />
              </div>

               <div>
                <label className="text-sm text-gray-400 block mb-1">Função</label>
                <select 
                  value={role}
                  onChange={e => setRole(e.target.value as UserRole)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500"
                >
                  <option value="OPERATOR">Operador (Vendas e Caixa)</option>
                  <option value="ADMIN">Administrador (Acesso Total)</option>
                </select>
              </div>

              <button 
                onClick={handleSave}
                className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 rounded-xl mt-4"
              >
                Cadastrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;