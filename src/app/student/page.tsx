'use client';
import { useStore } from '@/lib/store';
import { useState } from 'react';
import { Category, MenuItem } from '@/types';

const CATEGORIES: Category[] = ['Snacks', 'Meals', 'Beverages', 'Specials'];

export default function StudentMenu() {
    const { menu, addToCart } = useStore();
    const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

    const filteredItems = menu.filter(item => {
        const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
        return matchesCategory;
    });

    const handleAdd = (item: MenuItem) => {
        addToCart(item);
        // Optional: Add a toast logic here if time permits
    };

    return (
        <div className="container" style={{ paddingBottom: '80px' }}>
            <header style={{ padding: '32px 0' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Todays Menu</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Delicious meals waiting for you.</p>
            </header>

            {/* Category Filter */}
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '16px', scrollbarWidth: 'none' }}>
                <button
                    onClick={() => setActiveCategory('All')}
                    className={`badge ${activeCategory === 'All' ? 'badge-warning' : 'badge-neutral'}`}
                    style={{ padding: '8px 20px', fontSize: '1rem', cursor: 'pointer', border: 'none', transition: 'all 0.2s' }}
                >
                    All
                </button>
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`badge ${activeCategory === cat ? 'badge-warning' : 'badge-neutral'}`}
                        style={{ padding: '8px 20px', fontSize: '1rem', cursor: 'pointer', border: 'none', whiteSpace: 'nowrap', transition: 'all 0.2s' }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid-menu" style={{ marginTop: '24px' }}>
                {filteredItems.map(item => (
                    <div key={item.id} className="card animate-fade-in">
                        <div style={{ position: 'relative', height: '200px' }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            {!item.isAvailable || item.stock === 0 ? (
                                <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <span className="badge badge-danger" style={{ fontSize: '1.2rem', padding: '8px 16px' }}>Out of Stock</span>
                                </div>
                            ) : null}
                            {item.allowPreOrder && (
                                <div style={{ position: 'absolute', top: 12, right: 12 }}>
                                    <span className="badge" style={{ background: '#2D3436', color: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>Pre-Order</span>
                                </div>
                            )}
                        </div>
                        <div style={{ padding: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{item.name}</h3>
                                <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.1rem' }}>₹{item.price}</span>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.5' }}>{item.description}</p>

                            {item.allowPreOrder && (
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginBottom: '16px', background: '#F0F2F5', padding: '10px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ fontSize: '1.2rem' }}>🕒</span> Pickup after 12:00 PM
                                </div>
                            )}

                            <button
                                className={`btn btn-full ${!item.isAvailable || item.stock === 0 ? 'btn-secondary' : 'btn-primary'}`}
                                disabled={!item.isAvailable || item.stock === 0}
                                onClick={() => handleAdd(item)}
                            >
                                {(!item.isAvailable || item.stock === 0) ? 'Unavailable' : 'Add to Cart'}
                            </button>
                            <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                {item.stock < 10 && item.stock > 0 ? `Only ${item.stock} left!` : ''}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
