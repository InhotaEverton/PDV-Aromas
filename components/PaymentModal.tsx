import React, { useState, useEffect } from 'react';
import { PaymentMethod, PaymentEntry } from '../types';
import { useStore } from '../context/StoreContext';
import { X, CreditCard, Banknote, Smartphone, User } from 'lucide-react';
import clsx from 'clsx';

interface PaymentModalProps {
  total: number;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (payments: PaymentEntry[], clientId?: string) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ total, isOpen, onClose, onConfirm }) => {
  const { clients } = useStore();
  const [payments, setPayments] = useState<PaymentEntry[]>([]);
  const [amountInput, setAmountInput] = useState<string>('');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(PaymentMethod.CASH);
  const [selectedClientId, setSelectedClientId] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      setPayments([]);
      setAmountInput(total.toFixed(2));
      setSelectedMethod(PaymentMethod.CASH);
      setSelectedClientId('');
    }
  }, [isOpen, total]);

  const paidAmount = payments.reduce((acc, p) => acc + p.amount, 0);
  const remaining = total - paidAmount;
  const change = remaining < 0 ? Math.abs(remaining) : 0;

  const handleAddPayment = () => {
    const val = parseFloat(amountInput.replace(',', '.'));
    if (isNaN(val) || val <= 0) return;

    setPayments([...payments, { method: selectedMethod, amount: val }]);
    
    // Auto clear or set remaining for next input
    const newPaid = paidAmount + val;
    const newRemaining = total - newPaid;
    if (newRemaining > 0) {
      setAmountInput(newRemaining.toFixed(2));
    } else {
      setAmountInput('');
    }
  };

  const handleRemovePayment = (index: number) => {
    const newPayments = [...payments];
    newPayments.splice(index, 1);
    setPayments(newPayments);
    // Recalculate remaining to autofill input
    const currentPaid = newPayments.reduce((acc, p) => acc + p.amount, 0);
    setAmountInput((total - currentPaid).toFixed(2));
  };

  const handleFinalize = () => {
    if (remaining > 0) return;
    onConfirm(payments, selectedClientId || undefined);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-gray-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-700 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">Pagamento</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-2 bg-gray-800 rounded-full">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left: Methods & Input */}
          <div className="flex-1 p-6 space-y-6 overflow-y-auto">
            
            {/* Client Selector (Optional) */}
            <div className="bg-gray-800 p-3 rounded-xl border border-gray-700">
               <label className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                 <User size={12} /> Cliente (Opcional)
               </label>
               <select
                 value={selectedClientId}
                 onChange={(e) => setSelectedClientId(e.target.value)}
                 className="w-full bg-gray-900 text-white border border-gray-600 rounded-lg p-2 focus:outline-none focus:border-primary-500 text-sm"
               >
                 <option value="">Cliente Não Identificado</option>
                 {clients.map(c => (
                   <option key={c.id} value={c.id}>{c.name}</option>
                 ))}
               </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { id: PaymentMethod.CASH, label: 'Dinheiro', icon: Banknote },
                { id: PaymentMethod.PIX, label: 'Pix', icon: Smartphone },
                { id: PaymentMethod.DEBIT, label: 'Débito', icon: CreditCard },
                { id: PaymentMethod.CREDIT, label: 'Crédito', icon: CreditCard },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMethod(m.id)}
                  className={clsx(
                    "flex flex-col items-center justify-center p-4 rounded-xl border transition-all",
                    selectedMethod === m.id
                      ? "bg-primary-600 border-primary-500 text-white shadow-lg"
                      : "bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750"
                  )}
                >
                  <m.icon size={28} className="mb-2" />
                  <span className="font-medium">{m.label}</span>
                </button>
              ))}
            </div>

            <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
              <label className="block text-sm text-gray-400 mb-2">Valor a pagar</label>
              <div className="flex gap-2">
                <span className="flex items-center text-2xl text-gray-400 px-2">R$</span>
                <input
                  type="number"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddPayment()}
                  className="w-full bg-transparent text-3xl font-bold text-white focus:outline-none"
                  placeholder="0.00"
                  autoFocus
                />
                <button 
                  onClick={handleAddPayment}
                  disabled={!amountInput || parseFloat(amountInput) <= 0}
                  className="bg-gray-700 hover:bg-gray-600 px-4 rounded-lg text-white font-medium"
                >
                  Adicionar
                </button>
              </div>
            </div>

          </div>

          {/* Right: Summary */}
          <div className="w-full md:w-80 bg-gray-950 p-6 border-l border-gray-800 flex flex-col">
            <div className="flex-1 space-y-4">
              <div className="flex justify-between items-center text-lg font-medium text-gray-300">
                <span>Total Venda</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
              
              <div className="border-t border-gray-800 my-4 pt-4 space-y-2">
                {payments.map((p, idx) => (
                  <div key={idx} className="flex justify-between text-sm text-gray-400 animate-fadeIn">
                    <span>{p.method}</span>
                    <div className="flex items-center gap-2">
                      <span>R$ {p.amount.toFixed(2)}</span>
                      <button onClick={() => handleRemovePayment(idx)} className="text-red-500 hover:text-red-400">
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
               {remaining > 0 ? (
                 <div className="flex justify-between items-center text-red-400 font-bold text-xl">
                   <span>Falta:</span>
                   <span>R$ {remaining.toFixed(2)}</span>
                 </div>
               ) : (
                 <>
                   <div className="flex justify-between items-center text-green-500 font-bold text-xl">
                     <span>Pago:</span>
                     <span>R$ {paidAmount.toFixed(2)}</span>
                   </div>
                   {change > 0 && (
                     <div className="flex justify-between items-center text-blue-400 font-bold text-2xl bg-blue-400/10 p-3 rounded-lg">
                       <span>Troco:</span>
                       <span>R$ {change.toFixed(2)}</span>
                     </div>
                   )}
                 </>
               )}

              <button
                onClick={handleFinalize}
                disabled={remaining > 0.01}
                className={clsx(
                  "w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all",
                  remaining > 0.01
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-500 text-white shadow-green-900/20 transform active:scale-95"
                )}
              >
                Confirmar
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PaymentModal;