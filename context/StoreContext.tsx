import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Transaction, CashRegister, PaymentMethod, PaymentEntry, Client, User } from '../types';
import { MOCK_PRODUCTS, MOCK_CLIENTS, MOCK_USERS } from '../constants';

interface StoreContextType {
  // Data
  products: Product[];
  currentCart: CartItem[];
  transactions: Transaction[];
  currentCashRegister: CashRegister | null;
  clients: Client[];
  users: User[];
  currentUser: User | null;
  
  // Auth Actions
  login: (username: string, pass: string) => boolean;
  logout: () => void;

  // Cart Actions
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  
  // Transaction Actions
  processSale: (payments: PaymentEntry[], clientId?: string) => boolean;
  
  // Product Actions
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  
  // Client Actions
  addClient: (client: Omit<Client, 'id'>) => void;
  updateClient: (client: Client) => void;
  deleteClient: (clientId: string) => void;

  // User Actions
  addUser: (user: Omit<User, 'id'>) => void;
  deleteUser: (userId: string) => void;

  // Cash Register Actions
  openCashRegister: (initialBalance: number, operator: string) => void;
  closeCashRegister: (declaredBalance: number, notes: string) => void;
  getDailyReport: () => any;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // --- State ---
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('aromas_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('aromas_users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('aromas_products');
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });

  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('aromas_clients');
    return saved ? JSON.parse(saved) : MOCK_CLIENTS;
  });

  const [currentCart, setCurrentCart] = useState<CartItem[]>([]);
  
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('aromas_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentCashRegister, setCurrentCashRegister] = useState<CashRegister | null>(() => {
    const saved = localStorage.getItem('aromas_cash_register');
    return saved ? JSON.parse(saved) : null;
  });

  // --- Effects (Persistence) ---
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('aromas_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('aromas_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('aromas_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('aromas_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('aromas_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('aromas_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    if (currentCashRegister) {
      localStorage.setItem('aromas_cash_register', JSON.stringify(currentCashRegister));
    } else {
      localStorage.removeItem('aromas_cash_register');
    }
  }, [currentCashRegister]);

  // --- Actions ---

  const login = (username: string, pass: string): boolean => {
    const user = users.find(u => u.username === username && u.password === pass);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addToCart = (product: Product) => {
    setCurrentCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCurrentCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCurrentCart(prev => {
      return prev.map(item => {
        if (item.id === productId) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const clearCart = () => setCurrentCart([]);

  const processSale = (payments: PaymentEntry[], clientId?: string): boolean => {
    if (!currentCashRegister || currentCashRegister.status === 'CLOSED') {
      alert("O caixa está fechado!");
      return false;
    }

    const cartTotal = currentCart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const paidTotal = payments.reduce((acc, p) => acc + p.amount, 0);
    const change = paidTotal - cartTotal;

    if (change < 0) {
      alert("Valor pago insuficiente.");
      return false;
    }

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      items: [...currentCart],
      total: cartTotal,
      payments,
      change: change > 0 ? change : 0,
      cashRegisterId: currentCashRegister.id,
      clientId: clientId,
      status: 'COMPLETED'
    };

    setTransactions(prev => [...prev, newTransaction]);
    clearCart();
    return true;
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct = { ...productData, id: Date.now().toString() };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const addClient = (clientData: Omit<Client, 'id'>) => {
    const newClient = { ...clientData, id: Date.now().toString() };
    setClients(prev => [...prev, newClient]);
  };

  const updateClient = (updatedClient: Client) => {
    setClients(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));
  };

  const deleteClient = (clientId: string) => {
    setClients(prev => prev.filter(c => c.id !== clientId));
  };

  const addUser = (userData: Omit<User, 'id'>) => {
    const newUser = { ...userData, id: Date.now().toString() };
    setUsers(prev => [...prev, newUser]);
  };

  const deleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const openCashRegister = (initialBalance: number, operator: string) => {
    const newRegister: CashRegister = {
      id: Date.now().toString(),
      openedAt: Date.now(),
      closedAt: null,
      initialBalance,
      finalBalance: null,
      declaredBalance: null,
      operator,
      status: 'OPEN'
    };
    setCurrentCashRegister(newRegister);
  };

  const closeCashRegister = (declaredBalance: number, notes: string) => {
    if (!currentCashRegister) return;

    // Calculate system final balance
    const salesInSession = transactions.filter(t => t.cashRegisterId === currentCashRegister.id);
    const totalSales = salesInSession.reduce((acc, t) => acc + t.total, 0);
    const systemFinalBalance = currentCashRegister.initialBalance + totalSales;

    const closedRegister: CashRegister = {
      ...currentCashRegister,
      closedAt: Date.now(),
      finalBalance: systemFinalBalance,
      declaredBalance,
      notes,
      status: 'CLOSED'
    };
    
    console.log("Fechamento de caixa:", closedRegister);
    setCurrentCashRegister(null);
  };

  const getDailyReport = () => {
    const today = new Date().setHours(0, 0, 0, 0);
    const dailyTx = transactions.filter(t => t.timestamp >= today);

    const totalSales = dailyTx.reduce((acc, t) => acc + t.total, 0);
    const byPaymentMethod: Record<string, number> = {};
    const productCount: Record<string, number> = {};

    dailyTx.forEach(t => {
      // Payment aggregation
      t.payments.forEach(p => {
        let amount = p.amount;
        if (p.method === PaymentMethod.CASH && t.change > 0) {
           amount = Math.max(0, p.amount - t.change);
        }
        byPaymentMethod[p.method] = (byPaymentMethod[p.method] || 0) + amount;
      });

      // Product popularity
      t.items.forEach(i => {
        productCount[i.name] = (productCount[i.name] || 0) + i.quantity;
      });
    });

    const topProducts = Object.entries(productCount)
      .map(([name, quantity]) => ({ name, quantity }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    return {
      totalSales,
      countSales: dailyTx.length,
      byPaymentMethod,
      topProducts
    };
  };

  return (
    <StoreContext.Provider value={{
      currentUser,
      users,
      products,
      currentCart,
      transactions,
      currentCashRegister,
      clients,
      login,
      logout,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      processSale,
      addProduct,
      updateProduct,
      deleteProduct,
      addClient,
      updateClient,
      deleteClient,
      addUser,
      deleteUser,
      openCashRegister,
      closeCashRegister,
      getDailyReport
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};