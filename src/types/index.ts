export type Category = 'Snacks' | 'Meals' | 'Beverages' | 'Specials';
export type Role = 'student' | 'admin';
// Simplified status as requested: Preparing (Active) -> Completed (Done/History)
export type OrderStatus = 'Preparing' | 'Completed';

export interface User {
    id: string;
    name: string;
    email: string;
    password?: string; // Simple mock password
    role: Role;
    staffId?: number; // 1, 2, or 3 for admins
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
    createdAt: string;
    pickupTime?: string;
    token: string;
    assignedToStaffId: number; // 1, 2, or 3
}

export interface DbSchema {
    orders: Order[];
    menu: MenuItem[];
    users: User[];
    // Track total orders for round-robin assignment
    orderCount: number;
}
