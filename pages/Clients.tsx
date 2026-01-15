import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Client } from '../types';
import { Plus, Edit2, Users, Trash2, X } from 'lucide-react';

const Clients: React.FC = () => {
  const { clients, addClient, updateClient, deleteClient } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const openModal = (client?: Client) => {
    if (client) {
      setEditingClient(client);
      setName(client.name);
      setPhone(client.phone || '');
      setEmail(client.email || '');
      setNotes(client.notes || '');
    } else {
      setEditingClient(null);
      setName('');
      setPhone('');
      setEmail('');
      setNotes('');
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!name) return;
    
    const clientData = {
      name,
      phone,
      email,
      notes
    };

    if (editingClient) {
      updateClient({ ...editingClient, ...clientData });
    } else {
      addClient(clientData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja excluir o cliente "${name}"?`)) {
      deleteClient(id);
    }
  };

  return (
    <div className="flex-1 bg-gray-900 p-8 h-screen overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Users className="text-primary-500" size={32} />
          Clientes
        </h1>
        <button 
          onClick={() => openModal()}
          className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors"
        >
          <Plus size={20} /> Novo Cliente
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-gray-400 uppercase text-xs font-bold">
            <tr>
              <th className="p-4">Nome</th>
              <th className="p-4">Telefone</th>
              <th className="p-4">Email</th>
              <th className="p-4">Notas</th>
              <th className="p-4 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {clients.length === 0 ? (
               <tr>
                 <td colSpan={5} className="p-8 text-center text-gray-500">Nenhum cliente cadastrado.</td>
               </tr>
            ) : (
              clients.map((c) => (
                <tr key={c.id} className="hover:bg-gray-750 transition-colors">
                  <td className="p-4 text-white font-medium">{c.name}</td>
                  <td className="p-4 text-gray-300">{c.phone || '-'}</td>
                  <td className="p-4 text-gray-300">{c.email || '-'}</td>
                  <td className="p-4 text-gray-500 text-sm max-w-xs truncate">{c.notes || '-'}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => openModal(c)}
                        className="text-gray-400 hover:text-white p-2"
                        title="Editar"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(c.id, c.name)}
                        className="text-gray-400 hover:text-red-500 p-2"
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Client Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-gray-800 w-full max-w-md rounded-2xl p-6 border border-gray-700 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">
                {editingClient ? 'Editar Cliente' : 'Novo Cliente'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 block mb-1">Nome</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500"
                  placeholder="Nome completo"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 block mb-1">Telefone</label>
                <input 
                  type="text" 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500"
                  placeholder="(00) 00000-0000"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 block mb-1">Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500"
                  placeholder="cliente@email.com"
                />
              </div>

               <div>
                <label className="text-sm text-gray-400 block mb-1">Notas</label>
                <textarea 
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500 resize-none h-20"
                  placeholder="Preferências, endereço, etc."
                />
              </div>

              <button 
                onClick={handleSave}
                className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 rounded-xl mt-4"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clients;