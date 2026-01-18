'use client';
import { useStore } from '@/lib/store';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
    const { orders, updateOrderStatus, user } = useStore();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    if (user?.role !== 'admin') {
        router.push('/');
        return null;
    }

    // Identify current staff
    const staffId = user.staffId || 100;

    // Filter assignment
    const myOrders = orders.filter(o => o.assignedToStaffId === staffId && o.status !== 'Completed');
    const preparingOrders = myOrders.filter(o => o.status === 'Preparing');

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 className="h1">Kitchen Display System</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        {user.name}
                        {staffId <= 3 ? ` • Counter ${staffId}` : ''}
                    </p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>

                {/* Preparing Column (My Queue) */}
                <div style={{ background: 'rgba(33, 150, 243, 0.15)', padding: '16px', borderRadius: '12px', minHeight: '500px', border: '1px solid rgba(33, 150, 243, 0.3)' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', color: 'var(--text-main)' }}>
                        👨‍🍳 To Prepare & Serve
                        <span className="badge badge-info">{preparingOrders.length}</span>
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {preparingOrders.map(order => (
                            <div key={order.id} className="card animate-scale-up" style={{ borderLeft: '5px solid #2196f3' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-main)' }}>Token #{order.token}</span>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{new Date(order.createdAt).toLocaleTimeString()}</span>
                                </div>
                                <div style={{ fontSize: '0.9rem', marginBottom: '16px', color: 'var(--text-secondary)' }}>
                                    By: {order.userName}
                                </div>
                                <div style={{ marginBottom: '16px', padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    {order.items.map((item, i) => (
                                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', color: 'var(--text-main)' }}>
                                            <span style={{ fontWeight: 600 }}>{item.quantity}x {item.name}</span>
                                        </div>
                                    ))}
                                </div>
                                {order.pickupTime && (
                                    <div style={{ fontSize: '0.85rem', color: '#ff4757', marginBottom: '12px', fontWeight: 600 }}>
                                        ⏰ Pickup: {order.pickupTime}
                                    </div>
                                )}

                                <button
                                    onClick={() => updateOrderStatus(order.id, 'Completed')}
                                    className="btn btn-primary btn-full"
                                    style={{ background: '#4caf50', border: 'none' }}
                                >
                                    ✅ Mark Completed (Served)
                                </button>
                            </div>
                        ))}
                        {preparingOrders.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                                No active orders assigned to you.
                            </div>
                        )}
                    </div>
                </div>

                {/* Completed Column (Recent History) */}
                <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '16px', borderRadius: '12px', minHeight: '500px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--text-main)' }}>
                        History (This Session)
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {orders
                            .filter(o => o.assignedToStaffId === staffId && o.status === 'Completed')
                            .slice(0, 5) // Show last 5
                            .map(order => (
                                <div key={order.id} className="card" style={{ padding: '12px', opacity: 0.8 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>#{order.token}</span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>Served</span>
                                    </div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                        {order.items.length} items • ₹{order.totalAmount}
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
