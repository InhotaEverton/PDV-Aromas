import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { DollarSign, Lock, Unlock, AlertTriangle } from 'lucide-react';

const CashControl: React.FC = () => {
  const { currentCashRegister, openCashRegister, closeCashRegister, transactions } = useStore();
  const [initialAmount, setInitialAmount] = useState('');
  const [operatorName, setOperatorName] = useState('');
  
  const [closingAmount, setClosingAmount] = useState('');
  const [closingNotes, setClosingNotes] = useState('');

  // Calculations for display
  const salesInSession = transactions.filter(t => currentCashRegister && t.cashRegisterId === currentCashRegister.id);
  const totalSales = salesInSession.reduce((acc, t) => acc + t.total, 0);
  const expectedBalance = currentCashRegister ? currentCashRegister.initialBalance + totalSales : 0;

  const handleOpen = () => {
    if (!initialAmount || !operatorName) return;
    openCashRegister(parseFloat(initialAmount), operatorName);
    setInitialAmount('');
    setOperatorName('');
  };

  const handleClose = () => {
    if (!closingAmount) return;
    if (confirm("Tem certeza que deseja fechar o caixa?")) {
      closeCashRegister(parseFloat(closingAmount), closingNotes);
      setClosingAmount('');
      setClosingNotes('');
    }
  };

  return (
    <div className="flex-1 bg-gray-900 p-8 h-screen overflow-y-auto">
      <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <DollarSign className="text-primary-500" size={32} />
        Controle de Caixa
      </h1>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        
        {/* Status Card */}
        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
          <h2 className="text-xl font-bold text-gray-300 mb-6 flex items-center gap-2">
            Status Atual
          </h2>
          
          <div className="flex flex-col items-center justify-center py-8">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
              currentCashRegister ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
            }`}>
              {currentCashRegister ? <Unlock size={40} /> : <Lock size={40} />}
            </div>
            <span className={`text-2xl font-bold ${
              currentCashRegister ? 'text-green-500' : 'text-red-500'
            }`}>
              {currentCashRegister ? 'CAIXA ABERTO' : 'CAIXA FECHADO'}
            </span>
          </div>

          {currentCashRegister && (
             <div className="space-y-4 mt-4 bg-gray-900/50 p-4 rounded-xl">
                <div className="flex justify-between text-gray-400">
                  <span>Operador</span>
                  <span className="text-white font-medium">{currentCashRegister.operator}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Abertura</span>
                  <span className="text-white font-medium">{new Date(currentCashRegister.openedAt).toLocaleTimeString()}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Saldo Inicial</span>
                  <span className="text-white font-medium">R$ {currentCashRegister.initialBalance.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-700 pt-2 flex justify-between text-primary-500 font-bold text-lg">
                  <span>Vendas na Sessão</span>
                  <span>R$ {totalSales.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between text-gray-300 font-bold text-xl">
                  <span>Total Esperado</span>
                  <span>R$ {expectedBalance.toFixed(2)}</span>
                </div>
             </div>
          )}
        </div>

        {/* Action Card */}
        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
          {!currentCashRegister ? (
            // Open Cash Form
            <>
               <h2 className="text-xl font-bold text-white mb-6">Abertura de Caixa</h2>
               <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">Nome do Operador</label>
                    <input 
                      type="text" 
                      value={operatorName}
                      onChange={(e) => setOperatorName(e.target.value)}
                      className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-primary-500 focus:outline-none"
                      placeholder="Ex: João Silva"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">Valor Inicial (Fundo de Troco)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-gray-500">R$</span>
                      <input 
                        type="number" 
                        value={initialAmount}
                        onChange={(e) => setInitialAmount(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 pl-10 text-white focus:border-primary-500 focus:outline-none"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  <button 
                    onClick={handleOpen}
                    disabled={!initialAmount || !operatorName}
                    className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-4 rounded-xl mt-4 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Abrir Caixa
                  </button>
               </div>
            </>
          ) : (
            // Close Cash Form
            <>
               <h2 className="text-xl font-bold text-white mb-6">Fechamento de Caixa</h2>
               <div className="space-y-4">
                  <div className="bg-yellow-500/10 border border-yellow-500/20 p-3 rounded-lg flex gap-3 text-yellow-500 text-sm mb-4">
                    <AlertTriangle size={20} />
                    <p>Confira todo o dinheiro e comprovantes antes de fechar.</p>
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">Valor Contado em Caixa (Dinheiro)</label>
                    <div className="relative">
                       <span className="absolute left-3 top-3 text-gray-500">R$</span>
                       <input 
                        type="number" 
                        value={closingAmount}
                        onChange={(e) => setClosingAmount(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 pl-10 text-white focus:border-primary-500 focus:outline-none"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-400 mb-2 text-sm">Observações</label>
                    <textarea 
                      value={closingNotes}
                      onChange={(e) => setClosingNotes(e.target.value)}
                      className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-primary-500 focus:outline-none h-24 resize-none"
                      placeholder="Alguma divergência ou observação?"
                    />
                  </div>

                  {closingAmount && (
                    <div className="flex justify-between items-center bg-gray-900 p-3 rounded-lg">
                      <span className="text-gray-400">Diferença</span>
                      <span className={`font-bold ${
                        (parseFloat(closingAmount) - expectedBalance) < 0 ? 'text-red-500' : 'text-green-500'
                      }`}>
                         R$ {(parseFloat(closingAmount) - expectedBalance).toFixed(2)}
                      </span>
                    </div>
                  )}

                  <button 
                    onClick={handleClose}
                    disabled={!closingAmount}
                    className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-4 rounded-xl mt-4 transition-colors disabled:opacity-50"
                  >
                    Fechar Caixa
                  </button>
               </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CashControl;