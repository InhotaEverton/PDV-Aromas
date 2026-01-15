import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCategory, PaymentEntry } from '../types';
import CartSidebar from '../components/CartSidebar';
import PaymentModal from '../components/PaymentModal';
import clsx from 'clsx';
import { Coffee } from 'lucide-react';

const POS: React.FC = () => {
  const { products, addToCart, currentCart, processSale, currentCashRegister } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'ALL'>('ALL');
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'ALL', label: 'Todos', icon: null },
    { id: ProductCategory.COFFEE, label: 'Cafés', icon: Coffee },
  ];

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch && p.active;
  });

  const handleCheckout = () => {
    setPaymentModalOpen(true);
  };

  const handleConfirmPayment = (payments: PaymentEntry[], clientId?: string) => {
    const success = processSale(payments, clientId);
    if (success) {
      setPaymentModalOpen(false);
    }
  };

  const total = currentCart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!currentCashRegister || currentCashRegister.status === 'CLOSED') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-gray-900 text-center p-8">
        <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6">
            <span className="text-4xl">🔒</span>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Caixa Fechado</h2>
        <p className="text-gray-400 mb-8 max-w-md">Você precisa abrir o caixa antes de realizar qualquer venda.</p>
        <p className="text-sm text-primary-500">Acesse o menu 'Caixa' para iniciar.</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-900 overflow-hidden">
      {/* Product Grid Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Header / Filter */}
        <div className="p-4 md:p-6 bg-gray-900 z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Aromas Café</h1>
              <p className="text-gray-400 text-sm">Selecione os produtos</p>
            </div>
            <input 
              type="text" 
              placeholder="Buscar produto..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-lg w-full md:w-64 focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={clsx(
                  "flex items-center gap-2 px-5 py-3 rounded-xl font-medium whitespace-nowrap transition-all",
                  selectedCategory === cat.id
                    ? "bg-primary-600 text-white shadow-lg shadow-primary-900/40"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-750 hover:text-gray-200"
                )}
              >
                {cat.icon && <cat.icon size={18} />}
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 pt-0">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="group relative flex flex-col items-start bg-gray-800 p-4 rounded-2xl border border-gray-700 hover:border-primary-500 hover:bg-gray-750 transition-all active:scale-95 text-left h-36 justify-between shadow-lg"
              >
                <div className="w-full">
                  <span className="text-xs font-bold text-primary-500 uppercase tracking-wider mb-1 block">
                    {product.category}
                  </span>
                  <h3 className="text-gray-100 font-bold leading-tight line-clamp-2">
                    {product.name}
                  </h3>
                </div>
                <div className="w-full flex justify-between items-end mt-2">
                  <span className="text-xl font-bold text-white">
                    R$ {product.price.toFixed(2)}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-gray-700 group-hover:bg-primary-600 flex items-center justify-center text-white transition-colors">
                    +
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar (Cart) */}
      <div className="w-96 hidden lg:block h-full z-20">
        <CartSidebar onCheckout={handleCheckout} />
      </div>

      {/* Payment Modal */}
      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        onConfirm={handleConfirmPayment}
        total={total}
      />
    </div>
  );
};

export default POS;