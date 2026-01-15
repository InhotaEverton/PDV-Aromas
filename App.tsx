import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import Sidebar from './components/Sidebar';
import POS from './pages/POS';
import CashControl from './pages/CashControl';
import Products from './pages/Products';
import Clients from './pages/Clients';
import Reports from './pages/Reports';
import Login from './pages/Login';
import UsersPage from './pages/UsersPage';

function AppContent() {
  const { currentUser } = useStore();
  const [currentView, setCurrentView] = useState('pos');

  if (!currentUser) {
    return <Login />;
  }

  const renderView = () => {
    switch(currentView) {
      case 'pos': return <POS />;
      case 'cash': return <CashControl />;
      case 'products': return <Products />;
      case 'clients': return <Clients />;
      case 'reports': return <Reports />;
      case 'users': return <UsersPage />;
      default: return <POS />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-gray-900 text-gray-100 font-sans overflow-hidden">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />
      <main className="flex-1 flex flex-col relative h-full overflow-hidden">
        {renderView()}
      </main>
    </div>
  );
}

function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

export default App;