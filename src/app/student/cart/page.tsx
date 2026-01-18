'use client';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';

export default function Cart() {
    const { cart, removeFromCart, updateCartQuantity, placeOrder, clearCart } = useStore();
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentStep, setPaymentStep] = useState<'cart' | 'upi' | 'verifying' | 'success'>('cart');
    const [pickupTime, setPickupTime] = useState('');

    // UPI Config
    const UPI_ID = '9123514196@fam';
    const MERCHANT_NAME = 'CampusBites';
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Generate UPI String
    // tr = transaction ref (random), tn = transaction note
    const upiUrl = `upi://pay?pa=${UPI_ID}&pn=${MERCHANT_NAME}&am=${totalAmount}&cu=INR&tn=CampusBitesOrder`;

    // Load Razorpay Script
    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        document.body.appendChild(script);
        return () => { document.body.removeChild(script); };
    }, []);

    const initiatePayment = async () => {
        if (cart.length === 0) return;
        setIsProcessing(true);

        try {
            // Create Order on Server
            const res = await fetch('/api/payment/create-order', {
                method: 'POST',
                body: JSON.stringify({ amount: totalAmount })
            });
            const orderData = await res.json();

            if (orderData.isMock) {
                // Use existing Mock UI - Fallback to QR
                setIsProcessing(false);
                setPaymentStep('upi');
                return;
            }

            // Real Razorpay Checkout
            const options = {
                key: "YOUR_RAZORPAY_KEY_ID_HERE", // NOTE: CLIENT NEEDS TO ADD KEY HERE OR FETCH IT
                amount: orderData.amount,
                currency: orderData.currency,
                name: MERCHANT_NAME,
                description: "CampusBites Order",
                order_id: orderData.id,
                handler: function (response: any) {
                    // Payment Success
                    confirmOrder();
                },
                prefill: {
                    name: "Student",
                    email: "student@college.edu",
                    contact: "9999999999"
                },
                theme: { color: "#FF5E3A" }
            };

            const rzp1 = new (window as any).Razorpay(options);
            rzp1.open();
            setIsProcessing(false);

        } catch (e) {
            alert("Payment initiation failed. Using Mock Mode.");
            setPaymentStep('upi');
            setIsProcessing(false);
        }
    };

    const handlePaymentInitiation = () => {
        initiatePayment();
    };

    const simulateAutoVerification = async () => {
        setPaymentStep('verifying');
        // Simulate web socket / polling to bank
        await new Promise(resolve => setTimeout(resolve, 4000));
        setPaymentStep('success');
        await new Promise(resolve => setTimeout(resolve, 1000));
        confirmOrder();
    };

    const confirmOrder = async () => {
        setIsProcessing(true);
        try {
            const order = await placeOrder(!!pickupTime, pickupTime || undefined);
            router.push(`/student/orders?success=true`);
        } catch (e) {
            alert('Failed to place order');
            setPaymentStep('cart');
        } finally {
            setIsProcessing(false);
        }
    };

    if (cart.length === 0 && paymentStep === 'cart') {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '80px 20px' }}>
                <h2 style={{ color: 'var(--text-secondary)' }}>Your cart is empty</h2>
                <button onClick={() => router.push('/student')} className="btn btn-primary" style={{ marginTop: '20px' }}>Browse Menu</button>
            </div>
        );
    }

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '100px' }}>
            <h1 className="h1" style={{ marginBottom: '24px' }}>Checkout</h1>

            {/* Cart View */}
            {paymentStep === 'cart' && (
                <>
                    <div className="card" style={{ marginBottom: '24px' }}>
                        {cart.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #eee' }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>₹{item.price} x {item.quantity}</div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', background: '#f5f5f5', borderRadius: '8px' }}>
                                        <button onClick={() => updateCartQuantity(item.id, -1)} style={{ padding: '8px 12px' }}>-</button>
                                        <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{item.quantity}</span>
                                        <button onClick={() => updateCartQuantity(item.id, 1)} style={{ padding: '8px 12px' }}>+</button>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--danger)', padding: '8px' }}>×</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="card" style={{ marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Order Preferences</h3>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                Pickup Time (Optional Pre-order)
                            </label>
                            <input
                                type="time"
                                className="input"
                                value={pickupTime}
                                onChange={e => setPickupTime(e.target.value)}
                            />
                            <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '4px' }}>Leave empty for immediate preparation.</p>
                        </div>
                    </div>

                    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '20px', background: 'white', borderTop: '1px solid #eee', boxShadow: '0 -4px 12px rgba(0,0,0,0.05)' }}>
                        <div style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Total to Pay</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>₹{totalAmount}</div>
                            </div>
                            <button onClick={handlePaymentInitiation} disabled={isProcessing} className="btn btn-primary" style={{ padding: '12px 32px', fontSize: '1.1rem' }}>
                                {isProcessing ? 'Processing...' : 'Pay Now'}
                            </button>
                        </div>
                    </div>
                </>
            )}

            {/* UPI/Razorpay Payment Gateway Mock/Real UI */}
            {paymentStep !== 'cart' && (
                <div style={{ position: 'fixed', inset: 0, background: 'white', zIndex: 200, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '20px', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center' }}>
                        <button onClick={() => setPaymentStep('cart')} style={{ marginRight: '16px', fontSize: '1.5rem' }}>←</button>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Secure Payment</h2>
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', textAlign: 'center' }}>

                        {paymentStep === 'upi' && (
                            <div className="animate-scale-up" style={{ width: '100%', maxWidth: '400px' }}>
                                <div style={{ marginBottom: '32px' }}>
                                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>₹{totalAmount}</div>
                                    <div style={{ color: 'var(--text-secondary)' }}>Paying to {MERCHANT_NAME}</div>
                                </div>

                                {/* Alert for user education */}
                                <div className="alert alert-info" style={{ background: '#e3f2fd', color: '#0d47a1', padding: '10px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.85rem' }}>
                                    ℹ️ You are in Mock Mode because Razorpay keys are not configured. <br />Use the Simulation button below.
                                </div>

                                {/* QR Code */}
                                <div style={{ background: 'white', padding: '24px', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', display: 'inline-block', marginBottom: '32px', border: '1px solid #eee' }}>
                                    <QRCodeSVG value={upiUrl} size={200} level="H" />
                                    <div style={{ marginTop: '16px', fontSize: '0.9rem', color: '#666', fontWeight: 500 }}>Scan with any UPI App</div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <a href={upiUrl} className="btn btn-primary btn-full" style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', textDecoration: 'none' }}>
                                        <span>🚀</span> Open UPI App
                                    </a>

                                    <button onClick={simulateAutoVerification} className="btn btn-secondary btn-full">
                                        Simulate Payment (Demo)
                                    </button>
                                </div>

                                <p style={{ marginTop: '24px', fontSize: '0.8rem', color: '#999' }}>
                                    Secured by CampusBites Payments. <br /> UPI ID: {UPI_ID}
                                </p>
                            </div>
                        )}

                        {paymentStep === 'verifying' && (
                            <div className="animate-fade-in" style={{ textAlign: 'center' }}>
                                <div className="spinner" style={{ width: '64px', height: '64px', border: '5px solid #eee', borderTopColor: 'var(--primary)', borderRadius: '50%', margin: '0 auto 24px' }}></div>
                                <h3 style={{ marginBottom: '8px' }}>Verifying Payment...</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Please wait while we confirm with your bank.</p>
                                <div style={{ marginTop: '32px', fontSize: '0.8rem', color: '#666' }}>Do not press back or refresh</div>
                            </div>
                        )}

                        {paymentStep === 'success' && (
                            <div className="animate-scale-up" style={{ textAlign: 'center' }}>
                                <div style={{ width: '80px', height: '80px', background: '#2ed573', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', margin: '0 auto 24px' }}>
                                    ✓
                                </div>
                                <h3 style={{ marginBottom: '8px' }}>Payment Successful!</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Placing your order now...</p>
                            </div>
                        )}

                    </div>
                </div>
            )}
        </div>
    );
}
