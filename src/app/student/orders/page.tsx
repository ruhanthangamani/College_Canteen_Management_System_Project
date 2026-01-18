'use client';
import { useStore } from '@/lib/store';
import { useState, useEffect, Suspense } from 'react';
import { Order } from '@/types';
import { useRouter, useSearchParams } from 'next/navigation';

function OrdersContent() {
    const { orders, user } = useStore();
    const searchParams = useSearchParams();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');
    const [selectedReceipt, setSelectedReceipt] = useState<Order | null>(null);

    // Filter orders for this user
    const myOrders = orders.filter(o => o.userId === user?.id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Active = Preparing. History = Completed.
    const activeOrders = myOrders.filter(o => o.status === 'Preparing');
    const historyOrders = myOrders.filter(o => o.status === 'Completed');

    // Handle Modal from URL
    useEffect(() => {
        const receiptId = searchParams.get('receipt');
        if (receiptId) {
            const order = myOrders.find(o => o.id === receiptId);
            if (order) setSelectedReceipt(order);
        } else {
            setSelectedReceipt(null);
        }
    }, [searchParams, myOrders]);

    const closeModal = () => {
        router.replace('/student/orders');
        setSelectedReceipt(null);
    };

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '80px' }}>
            <h1 className="h1" style={{ marginBottom: '24px' }}>My Orders</h1>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', borderBottom: '1px solid #eee' }}>
                <button
                    onClick={() => setActiveTab('active')}
                    style={{
                        padding: '12px 24px',
                        borderBottom: activeTab === 'active' ? '3px solid var(--primary)' : '3px solid transparent',
                        fontWeight: activeTab === 'active' ? 700 : 500,
                        color: activeTab === 'active' ? 'var(--primary)' : 'var(--text-secondary)'
                    }}
                >
                    Active Orders
                </button>
                <button
                    onClick={() => setActiveTab('history')}
                    style={{
                        padding: '12px 24px',
                        borderBottom: activeTab === 'history' ? '3px solid var(--primary)' : '3px solid transparent',
                        fontWeight: activeTab === 'history' ? 700 : 500,
                        color: activeTab === 'history' ? 'var(--primary)' : 'var(--text-secondary)'
                    }}
                >
                    History
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {(activeTab === 'active' ? activeOrders : historyOrders).map(order => (
                    <div key={order.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>#{order.token}</span>
                            <span className={`badge ${order.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                                {order.status === 'Completed' ? 'Picked Up' : 'Preparing'}
                            </span>
                        </div>

                        <div>
                            {order.items.map((item, idx) => (
                                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                                    <span>{item.quantity}x {item.name}</span>
                                    <span>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>

                        <div style={{ paddingTop: '12px', borderTop: '1px dashed #ddd', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>₹{order.totalAmount}</div>
                            {activeTab === 'history' && (
                                <button onClick={() => router.push(`?receipt=${order.id}`)} className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
                                    View Receipt
                                </button>
                            )}
                        </div>

                        {/* Assignment Display */}
                        {order.status === 'Preparing' && (
                            <div style={{ marginTop: '8px', padding: '12px', background: '#e3f2fd', borderRadius: '8px', color: '#0d47a1', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '1.5rem' }}>🧑‍🍳</span>
                                <div>
                                    <strong>Assigned to: Counter {order.assignedToStaffId}</strong><br />
                                    <span style={{ fontSize: '0.85rem' }}>Go to Counter {order.assignedToStaffId} to collect when called.</span>
                                </div>
                            </div>
                        )}
                    </div>
                ))}

                {(activeTab === 'active' ? activeOrders : historyOrders).length === 0 && (
                    <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                        No {activeTab} orders found.
                    </div>
                )}
            </div>

            {/* Receipt Modal */}
            {selectedReceipt && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }} onClick={closeModal}>
                    <div className="card animate-scale-up" style={{ width: '100%', maxWidth: '400px', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
                        <div style={{ textAlign: 'center', marginBottom: '20px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
                            <h2 style={{ color: 'var(--primary)' }}>CampusBites Receipt</h2>
                            <div style={{ color: '#888', fontSize: '0.8rem' }}>{new Date(selectedReceipt.createdAt).toLocaleString()}</div>
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            {selectedReceipt.items.map((item, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span>{item.quantity}x {item.name}</span>
                                    <span>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px dashed #ddd', paddingTop: '10px', fontWeight: 800, fontSize: '1.2rem' }}>
                            <span>Total Paid</span>
                            <span>₹{selectedReceipt.totalAmount}</span>
                        </div>

                        <div style={{ textAlign: 'center', marginTop: '20px', color: 'green', fontWeight: 600 }}>
                            PAID VIA UPI
                        </div>

                        <div style={{ marginTop: '24px', textAlign: 'center' }}>
                            <button onClick={closeModal} className="btn btn-primary btn-full">Close Receipt</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function StudentOrders() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <OrdersContent />
        </Suspense>
    );
}
