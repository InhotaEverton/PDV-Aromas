import React, { useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { BarChart2, TrendingUp, CreditCard } from 'lucide-react';

const Reports: React.FC = () => {
  const { getDailyReport } = useStore();
  
  // Recalculate report on render
  const report = useMemo(() => getDailyReport(), [getDailyReport]);
  
  const paymentData = Object.entries(report.byPaymentMethod).map(([name, value]) => ({
    name,
    value: value as number
  }));

  const productData = report.topProducts;

  const COLORS = ['#d97706', '#059669', '#2563eb', '#db2777'];

  return (
    <div className="flex-1 bg-gray-900 p-8 h-screen overflow-y-auto">
      <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <BarChart2 className="text-primary-500" size={32} />
        Relatórios do Dia
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
          <div className="text-gray-400 mb-2 flex items-center gap-2">
            <TrendingUp size={20} /> Total de Vendas
          </div>
          <div className="text-3xl font-bold text-white">
            R$ {report.totalSales.toFixed(2)}
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
           <div className="text-gray-400 mb-2 flex items-center gap-2">
            <BarChart2 size={20} /> Qtd. Transações
          </div>
          <div className="text-3xl font-bold text-white">
            {report.countSales}
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
           <div className="text-gray-400 mb-2 flex items-center gap-2">
            <CreditCard size={20} /> Ticket Médio
          </div>
          <div className="text-3xl font-bold text-white">
            R$ {(report.countSales > 0 ? report.totalSales / report.countSales : 0).toFixed(2)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Payment Methods Chart */}
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg min-h-[400px]">
          <h3 className="text-xl font-bold text-white mb-6">Faturamento por Pagamento</h3>
          {paymentData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={paymentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {paymentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              Sem dados hoje
            </div>
          )}
        </div>

        {/* Top Products Chart */}
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg min-h-[400px]">
          <h3 className="text-xl font-bold text-white mb-6">Top 5 Produtos Vendidos (Qtd)</h3>
          {productData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productData} layout="vertical">
                <XAxis type="number" stroke="#9ca3af" />
                <YAxis dataKey="name" type="category" stroke="#fff" width={100} />
                <Tooltip 
                   cursor={{fill: '#374151'}}
                   contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                />
                <Bar dataKey="quantity" fill="#d97706" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              Sem dados hoje
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Reports;