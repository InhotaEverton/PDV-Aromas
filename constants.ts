import { Product, ProductCategory, User } from "./types";

export const MOCK_PRODUCTS: Product[] = [
  { 
    id: '1', 
    name: 'Tradicional', 
    price: 25.00, 
    category: ProductCategory.COFFEE, 
    active: true,
    description: 'Café clássico e equilibrado. Torra Escura.' 
  },
  { 
    id: '2', 
    name: 'Gourmet', 
    price: 32.00, 
    category: ProductCategory.COFFEE, 
    active: true,
    description: 'Grãos selecionados com perfil sensorial refinado, notas frutadas e acidez equilibrada. Torra Média.' 
  },
  { 
    id: '3', 
    name: 'Superior', 
    price: 35.00, 
    category: ProductCategory.COFFEE, 
    active: true,
    description: 'Um café de qualidade superior com sabor marcante e aroma intenso. Torra Média.' 
  },
  { 
    id: '4', 
    name: 'Especial 84 Pontos', 
    price: 45.00, 
    category: ProductCategory.COFFEE, 
    active: true,
    description: 'Café de alta qualidade com 84 pontos na escala SCA, notas complexas e finalização suave.' 
  },
  { 
    id: '5', 
    name: 'Especial 87 Pontos', 
    price: 55.00, 
    category: ProductCategory.COFFEE, 
    active: true,
    description: 'Um café excepcional com 87 pontos, oferecendo uma experiência sensorial única com notas florais.' 
  },
  { 
    id: '6', 
    name: 'Especial 90 Pontos', 
    price: 65.00, 
    category: ProductCategory.COFFEE, 
    active: true,
    description: 'Café premium com 90 pontos, apresentando perfil aromático intenso e notas exóticas.' 
  },
  { 
    id: '7', 
    name: 'Especial 93 Pontos', 
    price: 85.00, 
    category: ProductCategory.COFFEE, 
    active: true,
    description: 'Nossa seleção mais refinada com 93 pontos, um café raro com características excepcionais.' 
  },
  { 
    id: '8', 
    name: 'Drip Coffee', 
    price: 35.00, 
    category: ProductCategory.COFFEE, 
    active: true,
    description: 'Café em sachê para um preparo prático e saboroso, ideal para viagens ou escritório.' 
  },
];

export const MOCK_CLIENTS = [
  { id: '1', name: 'Cliente Balcão', phone: '', email: '' },
  { id: '2', name: 'Maria Silva', phone: '11999999999', email: 'maria@email.com' },
];

export const MOCK_USERS: User[] = [
  { 
    id: '1', 
    name: 'Administrador', 
    username: 'Aromas', 
    password: 'Coffee2026', 
    role: 'ADMIN' 
  }
];

export const APP_NAME = "Aromas Café";