import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, ProductCategory } from '../types';
import { Plus, Edit2, Package, Trash2, X } from 'lucide-react';

const Products: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<ProductCategory>(ProductCategory.COFFEE);
  const [description, setDescription] = useState('');
  const [active, setActive] = useState(true);

  const openModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setName(product.name);
      setPrice(product.price.toString());
      setCategory(product.category);
      setDescription(product.description || '');
      setActive(product.active);
    } else {
      setEditingProduct(null);
      setName('');
      setPrice('');
      setCategory(ProductCategory.COFFEE);
      setDescription('');
      setActive(true);
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!name || !price) return;
    
    const productData = {
      name,
      price: parseFloat(price),
      category,
      description,
      active
    };

    if (editingProduct) {
      updateProduct({ ...editingProduct, ...productData });
    } else {
      addProduct(productData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja excluir o produto "${name}"?`)) {
      deleteProduct(id);
    }
  };

  return (
    <div className="flex-1 bg-gray-900 p-8 h-screen overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Package className="text-primary-500" size={32} />
          Produtos
        </h1>
        <button 
          onClick={() => openModal()}
          className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors"
        >
          <Plus size={20} /> Novo Produto
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-gray-400 uppercase text-xs font-bold">
            <tr>
              <th className="p-4">Nome</th>
              <th className="p-4">Categoria</th>
              <th className="p-4">Descrição</th>
              <th className="p-4">Preço</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-750 transition-colors">
                <td className="p-4 text-white font-medium">{p.name}</td>
                <td className="p-4 text-gray-400">
                  <span className="px-2 py-1 bg-gray-700 rounded text-xs">
                    {p.category}
                  </span>
                </td>
                <td className="p-4 text-gray-500 text-sm max-w-xs truncate">{p.description}</td>
                <td className="p-4 text-white">R$ {p.price.toFixed(2)}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                    p.active ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                  }`}>
                    {p.active ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => openModal(p)}
                      className="text-gray-400 hover:text-white p-2"
                      title="Editar"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(p.id, p.name)}
                      className="text-gray-400 hover:text-red-500 p-2"
                      title="Excluir"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-gray-800 w-full max-w-md rounded-2xl p-6 border border-gray-700 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">
                {editingProduct ? 'Editar Produto' : 'Novo Produto'}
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
                />
              </div>

               <div>
                <label className="text-sm text-gray-400 block mb-1">Descrição</label>
                <textarea 
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500 resize-none h-20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 block mb-1">Preço</label>
                  <input 
                    type="number" 
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500"
                  />
                </div>
                <div>
                   <label className="text-sm text-gray-400 block mb-1">Categoria</label>
                   <select 
                     value={category}
                     onChange={e => setCategory(e.target.value as ProductCategory)}
                     className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary-500"
                   >
                     {Object.values(ProductCategory).map(c => (
                       <option key={c} value={c}>{c}</option>
                     ))}
                   </select>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button 
                   onClick={() => setActive(!active)}
                   className={`w-12 h-6 rounded-full p-1 transition-colors ${active ? 'bg-primary-600' : 'bg-gray-600'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${active ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
                <span className="text-white">{active ? 'Produto Ativo' : 'Produto Inativo'}</span>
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

export default Products;