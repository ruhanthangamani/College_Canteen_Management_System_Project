export type Category = 'Snacks' | 'Meals' | 'Beverages' | 'Specials';
export type Role = 'student' | 'admin';
export type OrderStatus = 'Pending' | 'Preparing' | 'Ready' | 'Completed';

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
}

export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    category: Category;
    image: string;
    stock: number;
    isAvailable: boolean;
    allowPreOrder: boolean;
}

export interface CartItem extends MenuItem {
    quantity: number;
}

export interface Order {
    id: string;
    userId: string;
    userName: string;
    items: CartItem[];
    totalAmount: number;
    status: OrderStatus;
    createdAt: string; // ISO String
    pickupTime?: string;
    token: string; // Order ID/Token for pickup
}
