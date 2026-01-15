export enum PaymentMethod {
  CASH = 'DINHEIRO',
  PIX = 'PIX',
  CREDIT = 'CREDITO',
  DEBIT = 'DEBITO'
}

export enum ProductCategory {
  COFFEE = 'Cafés',
  // Removed other categories as requested
}

export type UserRole = 'ADMIN' | 'OPERATOR';

export interface User {
  id: string;
  name: string;
  username: string;
  password?: string; // In a real app, never store plain text
  role: UserRole;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  active: boolean;
  image?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface PaymentEntry {
  method: PaymentMethod;
  amount: number;
}

export interface Transaction {
  id: string;
  timestamp: number;
  items: CartItem[];
  total: number;
  payments: PaymentEntry[];
  change: number; // Troco
  cashRegisterId: string;
  clientId?: string; // Optional Client
  status: 'COMPLETED' | 'CANCELLED';
}

export interface CashRegister {
  id: string;
  openedAt: number;
  closedAt: number | null;
  initialBalance: number;
  finalBalance: number | null; // Calculated by system
  declaredBalance: number | null; // Counted by human
  operator: string;
  status: 'OPEN' | 'CLOSED';
  notes?: string;
}

export interface Client {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  notes?: string;
}

export interface SalesReport {
  totalSales: number;
  countSales: number;
  byPaymentMethod: Record<string, number>;
  topProducts: { name: string; quantity: number }[];
}