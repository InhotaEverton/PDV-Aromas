import React from 'react';
import { useStore } from '../context/StoreContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';

interface CartSidebarProps {
  onCheckout: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ onCheckout }) => {
  const { currentCart, updateCartQuantity, removeFromCart, currentCashRegister } = useStore();

  const total = currentCart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const isCashClosed = !currentCashRegister || currentCashRegister.status !== 'OPEN';

  return (
    <div className="flex flex-col h-full bg-gray-900 border-l border-gray-800 shadow-xl w-full max-w-sm">
      <div className="p-4 border-b border-gray-800 flex items-center gap-2">
        <ShoppingBag className="text-primary-500" />
        <h2 className="text-xl font-bold text-white">Pedido Atual</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {currentCart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-60">
            <ShoppingBag size={48} className="mb-2" />
            <p>Seu carrinho está vazio</p>
          </div>
        ) : (
          currentCart.map((item) => (
            <div key={item.id} className="flex flex-col bg-gray-800 p-3 rounded-lg border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <span className="text-gray-100 font-medium leading-tight">{item.name}</span>
                <span className="text-gray-100 font-bold ml-2">
                  R$ {(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="text-xs text-gray-400">
                  R$ {item.price.toFixed(2)} un
                </div>
                <div className="flex items-center gap-3 bg-gray-900 rounded-md p-1">
                  <button 
                    onClick={() => updateCartQuantity(item.id, -1)}
                    className="w-7 h-7 flex items-center justify-center bg-gray-800 rounded hover:bg-gray-700 text-gray-300 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-white font-mono w-4 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => updateCartQuantity(item.id, 1)}
                    className="w-7 h-7 flex items-center justify-center bg-primary-600 rounded hover:bg-primary-500 text-white transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-400 hover:text-red-300 p-2"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 bg-gray-950 border-t border-gray-800">
        <div className="flex justify-between items-end mb-4">
          <span className="text-gray-400 text-sm">Total a Pagar</span>
          <span className="text-3xl font-bold text-white">
            R$ {total.toFixed(2)}
          </span>
        </div>

        <button
          onClick={onCheckout}
          disabled={currentCart.length === 0 || isCashClosed}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-95 ${
            currentCart.length === 0 || isCashClosed
              ? "bg-gray-800 text-gray-500 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-500 text-white shadow-green-900/20"
          }`}
        >
           {isCashClosed ? "Caixa Fechado" : "Finalizar Venda"}
        </button>
      </div>
    </div>
  );
};

export default CartSidebar;