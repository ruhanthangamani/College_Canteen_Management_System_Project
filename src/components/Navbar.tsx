'use client';
import { useStore } from '@/lib/store';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const { user, cart, logout } = useStore();
    const pathname = usePathname();

    if (!user) return null;

    const isStudent = user.role === 'student';

    return (
        <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 100, padding: '0' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link href={isStudent ? "/student" : "/admin"} style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', overflow: 'visible' }}>
                    <img src="/logo.png" alt="Logo" style={{ width: '80px', height: '80px', objectFit: 'contain', transform: 'scale(3.0)', transformOrigin: 'left center' }} />
                </Link>

                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    {isStudent && (
                        <>
                            <Link href="/student" style={{ color: pathname === '/student' ? 'var(--primary)' : 'inherit', fontWeight: pathname === '/student' ? 600 : 400 }}>Menu</Link>
                            <Link href="/student/orders" style={{ color: pathname === '/student/orders' ? 'var(--primary)' : 'inherit', fontWeight: pathname === '/student/orders' ? 600 : 400 }}>Orders</Link>
                            <Link href="/student/cart" style={{ position: 'relative', color: pathname === '/student/cart' ? 'var(--primary)' : 'inherit', fontWeight: pathname === '/student/cart' ? 600 : 400 }}>
                                Cart
                                {cart.length > 0 && (
                                    <span style={{
                                        position: 'absolute', top: -8, right: -12,
                                        background: 'var(--danger)', color: 'white',
                                        fontSize: '0.7rem', padding: '2px 6px', borderRadius: '10px'
                                    }}>
                                        {cart.reduce((a, b) => a + b.quantity, 0)}
                                    </span>
                                )}
                            </Link>
                        </>
                    )}

                    {user.role === 'admin' && (
                        <>
                            <Link href="/admin" style={{ color: pathname === '/admin' ? 'var(--primary)' : 'inherit', fontWeight: pathname === '/admin' ? 600 : 400 }}>Orders</Link>
                            <Link href="/admin/menu" style={{ color: pathname === '/admin/menu' ? 'var(--primary)' : 'inherit', fontWeight: pathname === '/admin/menu' ? 600 : 400 }}>Stock</Link>
                            <Link href="/admin/add-product" style={{ color: pathname === '/admin/add-product' ? 'var(--primary)' : 'inherit', fontWeight: pathname === '/admin/add-product' ? 600 : 400 }}>+ Add Product</Link>
                        </>
                    )}

                    <div style={{ paddingLeft: '20px', borderLeft: '1px solid #ddd', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Hi, {user.name}</span>
                        <button onClick={logout} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>Logout</button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
