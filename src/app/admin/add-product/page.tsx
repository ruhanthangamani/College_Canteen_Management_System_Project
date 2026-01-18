'use client';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

export default function AddProductPage() {
    const { menu, user } = useStore();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    // Form state
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('Snacks');
    const [imageUrl, setImageUrl] = useState('');
    const [stock, setStock] = useState('');
    const [allowPreOrder, setAllowPreOrder] = useState(false);

    // Redirect if not admin
    if (!user || user.role !== 'admin') {
        router.push('/');
        return null;
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const newProduct = {
                id: Date.now().toString(),
                name,
                description,
                price: parseFloat(price),
                category,
                image: imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=60',
                stock: parseInt(stock),
                isAvailable: true,
                allowPreOrder,
            };

            // Update menu via API
            const res = await fetch('/api/db', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'menu',
                    data: [...menu, newProduct]
                })
            });

            if (res.ok) {
                alert('Product added successfully!');
                router.push('/admin/menu');
            } else {
                alert('Failed to add product');
            }
        } catch (error) {
            alert('Error adding product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '40px 20px', maxWidth: '600px' }}>
            <h1 className="h1" style={{ marginBottom: '32px' }}>Add New Product</h1>

            <form onSubmit={handleSubmit} className="card" style={{ padding: '32px' }}>
                <div style={{ marginBottom: '20px' }}>
                    <label className="label">Product Name *</label>
                    <input
                        type="text"
                        className="input"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                        placeholder="e.g., Masala Dosa"
                    />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label className="label">Description *</label>
                    <textarea
                        className="input"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        required
                        rows={3}
                        placeholder="Brief description of the item"
                        style={{ resize: 'vertical' }}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                    <div>
                        <label className="label">Price (₹) *</label>
                        <input
                            type="number"
                            className="input"
                            value={price}
                            onChange={e => setPrice(e.target.value)}
                            required
                            min="1"
                            placeholder="120"
                        />
                    </div>

                    <div>
                        <label className="label">Stock Quantity *</label>
                        <input
                            type="number"
                            className="input"
                            value={stock}
                            onChange={e => setStock(e.target.value)}
                            required
                            min="0"
                            placeholder="50"
                        />
                    </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label className="label">Category *</label>
                    <select
                        className="input"
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                        required
                    >
                        <option value="Snacks">Snacks</option>
                        <option value="Meals">Meals</option>
                        <option value="Beverages">Beverages</option>
                        <option value="Specials">Specials</option>
                    </select>
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label className="label">Image URL (Optional)</label>
                    <input
                        type="url"
                        className="input"
                        value={imageUrl}
                        onChange={e => setImageUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                    />
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Leave blank for default image
                    </p>
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={allowPreOrder}
                            onChange={e => setAllowPreOrder(e.target.checked)}
                            style={{ width: '18px', height: '18px' }}
                        />
                        <span className="label" style={{ marginBottom: 0 }}>Allow Pre-order</span>
                    </label>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                        style={{ flex: 1 }}
                    >
                        {loading ? 'Adding...' : 'Add Product'}
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => router.push('/admin/menu')}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
