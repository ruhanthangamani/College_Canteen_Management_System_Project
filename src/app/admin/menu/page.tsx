'use client';
import { useStore } from '@/lib/store';
import { useState } from 'react';

export default function AdminMenu() {
    const { menu, updateStock } = useStore();

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '24px' }}>Inventory Management</h1>

            <div className="card" style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                    <thead style={{ background: '#F5F6FA' }}>
                        <tr>
                            <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)' }}>Item</th>
                            <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)' }}>Category</th>
                            <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)' }}>Stock Level</th>
                            <th style={{ padding: '16px', textAlign: 'left', color: 'var(--text-secondary)' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {menu.map(item => (
                            <tr key={item.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={item.image} alt={item.name} style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }} />
                                    <span style={{ fontWeight: 600 }}>{item.name}</span>
                                </td>
                                <td style={{ padding: '16px' }}><span className="badge badge-neutral">{item.category}</span></td>
                                <td style={{ padding: '16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <button onClick={() => updateStock(item.id, Math.max(0, item.stock - 5))} className="btn btn-secondary" style={{ width: '32px', height: '32px', padding: 0 }}>-5</button>
                                        <input
                                            type="number"
                                            value={item.stock}
                                            onChange={(e) => updateStock(item.id, parseInt(e.target.value) || 0)}
                                            style={{ width: '60px', padding: '8px', textAlign: 'center', border: '1px solid #ddd', borderRadius: '4px', fontWeight: 600 }}
                                        />
                                        <button onClick={() => updateStock(item.id, item.stock + 5)} className="btn btn-secondary" style={{ width: '32px', height: '32px', padding: 0 }}>+5</button>
                                    </div>
                                </td>
                                <td style={{ padding: '16px' }}>
                                    {item.stock > 0 ? (
                                        <span className="badge badge-success">In Stock</span>
                                    ) : (
                                        <span className="badge badge-danger">Out of Stock</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
