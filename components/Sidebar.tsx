import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingCart, Package, DollarSign, BarChart2, Users, LogOut, Shield } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
  currentView: string;
  onChangeView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
  const { currentUser, logout } = useStore();
  const isAdmin = currentUser?.role === 'ADMIN';

  const menuItems = [
    { id: 'pos', label: 'PDV', icon: ShoppingCart, allowed: true },
    { id: 'cash', label: 'Caixa', icon: DollarSign, allowed: true },
    { id: 'products', label: 'Produtos', icon: Package, allowed: isAdmin },
    { id: 'clients', label: 'Clientes', icon: Users, allowed: isAdmin },
    { id: 'reports', label: 'Relatórios', icon: BarChart2, allowed: isAdmin },
    { id: 'users', label: 'Usuários', icon: Shield, allowed: isAdmin },
  ];

  return (
    <div className="w-24 bg-gray-950 flex flex-col items-center py-6 border-r border-gray-800 z-20">
      <div className="mb-8 flex justify-center w-full px-2">
         <div className="flex flex-col items-center justify-center text-center">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-600/20 mb-1">
              AC
            </div>
            <span className="text-primary-500 font-bold text-xs leading-tight">Aromas<br/>Café</span>
         </div>
      </div>
      
      <nav className="flex-1 flex flex-col gap-4 w-full px-2">
        {menuItems.filter(i => i.allowed).map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={clsx(
                "flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-gray-800 text-primary-500 shadow-inner" 
                  : "text-gray-500 hover:bg-gray-900 hover:text-gray-300"
              )}
            >
              <Icon size={24} className={clsx("mb-1", isActive && "stroke-primary-500")} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mb-4 w-full px-2">
        <button
          onClick={logout}
          className="flex flex-col items-center justify-center p-3 rounded-xl text-red-500 hover:bg-gray-900 w-full transition-colors"
        >
          <LogOut size={24} className="mb-1" />
          <span className="text-[10px] font-medium">Sair</span>
        </button>
      </div>
      
      <div className="mt-auto text-gray-600 text-[10px] text-center px-1">
        {currentUser?.username}
      </div>
    </div>
  );
};

export default Sidebar;