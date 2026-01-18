'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, MenuItem, Order, CartItem, Role, OrderStatus } from '@/types';
import { INITIAL_MENU } from './data';

interface StoreContextType {
    user: User | null;
    menu: MenuItem[];
    cart: CartItem[];
    orders: Order[];
    login: (email: string, password: string) => Promise<boolean>;
    register: (name: string, email: string, password: string) => Promise<boolean>;
    logout: () => void;
    addToCart: (item: MenuItem) => void;
    removeFromCart: (itemId: string) => void;
    updateCartQuantity: (itemId: string, delta: number) => void;
    clearCart: () => void;
    placeOrder: (isPreOrder: boolean, pickupTime?: string) => Promise<Order>;
    updateOrderStatus: (orderId: string, status: OrderStatus) => void;
    updateStock: (itemId: string, stock: number) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [menu, setMenu] = useState<MenuItem[]>(INITIAL_MENU);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [orderCount, setOrderCount] = useState(0);
    const [isInitialized, setIsInitialized] = useState(false);

    // Refs for polling access
    const ordersRef = React.useRef(orders);
    const menuRef = React.useRef(menu);
    const countRef = React.useRef(orderCount);
    useEffect(() => { ordersRef.current = orders; }, [orders]);
    useEffect(() => { menuRef.current = menu; }, [menu]);
    useEffect(() => { countRef.current = orderCount; }, [orderCount]);

    // Helpers to persist
    const persistOrdersAndCount = async (newOrders: Order[], newCount: number) => {
        setOrders(newOrders);
        setOrderCount(newCount);
        try {
            await fetch('/api/db', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orders: newOrders, orderCount: newCount })
            });
        } catch (e) { console.error(e); }
    };

    const persistMenu = async (newMenu: MenuItem[]) => {
        setMenu(newMenu);
        try {
            await fetch('/api/db', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ menu: newMenu })
            });
        } catch (e) { console.error(e); }
    };

    // Initialization & Polling
    useEffect(() => {
        const savedUser = localStorage.getItem('canteen_user');
        if (savedUser) try { setUser(JSON.parse(savedUser)) } catch (e) { }

        const sync = async () => {
            try {
                const res = await fetch('/api/db');
                if (!res.ok) return;
                const data = await res.json();

                if (data.orders && JSON.stringify(data.orders) !== JSON.stringify(ordersRef.current)) {
                    setOrders(data.orders);
                }
                if (data.menu && JSON.stringify(data.menu) !== JSON.stringify(menuRef.current)) {
                    setMenu(data.menu);
                }
                if (typeof data.orderCount === 'number' && data.orderCount !== countRef.current) {
                    setOrderCount(data.orderCount);
                }

                if (!isInitialized) setIsInitialized(true);
            } catch (e) {
                console.error("Sync failed", e);
            }
        };

        sync();
        const interval = setInterval(sync, 1000);
        return () => clearInterval(interval);
    }, []);

    // User Persistence
    useEffect(() => {
        if (user) localStorage.setItem('canteen_user', JSON.stringify(user));
        else localStorage.removeItem('canteen_user');
    }, [user]);

    // --- Actions ---

    const login = async (email: string, password: string): Promise<boolean> => {
        // Fetch fresh users from DB
        try {
            const res = await fetch('/api/db');
            const data = await res.json();
            // Case insensitive match for email
            const found = data.users.find((u: User) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
            if (found) {
                setUser(found);
                return true;
            }
        } catch (e) { console.error(e) }
        return false;
    };

    const register = async (name: string, email: string, password: string) => {
        try {
            const res = await fetch('/api/db');
            const data = await res.json();

            if (data.users.find((u: User) => u.email.toLowerCase() === email.toLowerCase())) {
                throw new Error("User already exists");
            }

            const newUser: User = {
                id: Math.random().toString(36).substr(2, 9),
                name,
                email,
                password,
                role: 'student'
            };

            const updatedUsers = [...data.users, newUser];

            await fetch('/api/db', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ users: updatedUsers })
            });

            setUser(newUser);
            return true;
        } catch (e) { return false; }
    };

    const logout = () => {
        setUser(null);
        setCart([]);
        localStorage.removeItem('canteen_user');
        window.location.href = '/';
    };

    const addToCart = (item: MenuItem) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (itemId: string) => {
        setCart(prev => prev.filter(i => i.id !== itemId));
    };

    const updateCartQuantity = (itemId: string, delta: number) => {
        setCart(prev => prev.map(item => {
            if (item.id === itemId) {
                const newQty = Math.max(0, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }).filter(item => item.quantity > 0));
    }

    const clearCart = () => setCart([]);

    const placeOrder = async (isPreOrder: boolean, pickupTime?: string): Promise<Order> => {
        if (!user) throw new Error('User not logged in');

        await new Promise(resolve => setTimeout(resolve, 800));

        // Round Robin Assignment Logic
        const currentCount = countRef.current;
        const nextCount = currentCount + 1;
        const assignedStaffId = (currentCount % 3) + 1;

        const newOrder: Order = {
            id: Math.random().toString(36).substr(2, 6).toUpperCase(),
            userId: user.id,
            userName: user.name,
            items: [...cart],
            totalAmount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: 'Preparing',
            createdAt: new Date().toISOString(),
            pickupTime,
            token: Math.floor(1000 + Math.random() * 9000).toString(),
            assignedToStaffId: assignedStaffId
        };

        const nextOrders = [newOrder, ...ordersRef.current];
        await persistOrdersAndCount(nextOrders, nextCount);

        // Update Stock
        const currentMenu = menuRef.current;
        const nextMenu = currentMenu.map(item => {
            const cartItem = cart.find(c => c.id === item.id);
            if (cartItem) {
                return { ...item, stock: Math.max(0, item.stock - cartItem.quantity) };
            }
            return item;
        });
        await persistMenu(nextMenu);

        setCart([]);
        return newOrder;
    };

    const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
        const currentOrders = ordersRef.current;
        const nextOrders = currentOrders.map(o => o.id === orderId ? { ...o, status } : o);
        await persistOrdersAndCount(nextOrders, countRef.current);
    };

    const updateStock = async (itemId: string, stock: number) => {
        const currentMenu = menuRef.current;
        const nextMenu = currentMenu.map(item => item.id === itemId ? { ...item, stock } : item);
        await persistMenu(nextMenu);
    }

    return (
        <StoreContext.Provider value={{
            user, menu, cart, orders, login, register, logout, addToCart, removeFromCart, updateCartQuantity, clearCart, placeOrder, updateOrderStatus, updateStock
        }}>
            {children}
        </StoreContext.Provider>
    );
}

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) throw new Error('useStore must be used within StoreProvider');
    return context;
};
