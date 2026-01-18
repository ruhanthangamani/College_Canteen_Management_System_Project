'use client';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { login, register } = useStore();
  const router = useRouter();

  const [isLoginMode, setIsLoginMode] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // OTP States
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (e: string) => {
    return e.endsWith('@ch.students.amrita.edu') || e.endsWith('@ch.amrita.edu') || e.endsWith('@kitchen.com'); // Allow kitchen for demo staff
  };

  const handleSendOTP = async () => {
    if (!validateEmail(email)) {
      setError('Please use a valid college email (@ch.students.amrita.edu or @ch.amrita.edu)');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();

      if (data.success) {
        setGeneratedOtp(data.debugOtp || ''); // In real prod, this comes from user input matches DB
        // If debugOtp is present, we are in mock/hybrid mode, so alert it.
        // In real mode (debugOtp empty), user must check email.
        if (data.debugOtp) {
          alert(`DEMO MODE: OTP is ${data.debugOtp}. (Configure SMTP for real emails)`);
        } else {
          alert(`OTP sent to ${email}. Please check your inbox.`);
        }
        setOtpSent(true);
      } else {
        setError('Failed to send OTP. Try again.');
      }
    } catch (e) {
      setError('Network Error');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode !== generatedOtp) {
      setError('Invalid OTP');
      return;
    }
    setError('');
    setLoading(true);

    const success = await register(name, email, password);
    if (success) {
      router.push('/student');
    } else {
      setError('Registration failed. Email may already exist.');
    }
    setLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Check for staff
    const success = await login(email, password);
    if (success) {
      // Determine redirect based on email domain or role
      if (email.includes('kitchen.com')) {
        router.push('/admin');
      } else {
        router.push('/student');
      }
    } else {
      setError('Invalid email or password');
    }
    setLoading(false);
  };

  return (
    <main className="container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ maxWidth: '400px', width: '100%', padding: '0 2rem 2rem 2rem', borderTopLeftRadius: '0', borderTopRightRadius: '0', overflow: 'hidden' }}>

        {/* Logo Section */}
        <div style={{ textAlign: 'center', marginBottom: '8px', marginTop: '-40px' }}>
          <img src="/logo.png" alt="Civic Warriors" style={{ width: '350px', height: '350px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
        </div>

        <h1 style={{ textAlign: 'center', marginBottom: '0.5rem', marginTop: '-120px', color: 'var(--primary)' }}>
          Civic Warriors
        </h1>


        <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 600 }}>
          {isLoginMode ? 'Welcome Back' : 'Create Account'}
        </h2>

        {error && <div style={{ background: '#fee', color: 'red', padding: '10px', borderRadius: '8px', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={isLoginMode ? handleLogin : handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

          {/* Login Mode */}
          {isLoginMode && (
            <>
              <div>
                <label className="label">College Email</label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="example@ch.students.amrita.edu" className="input" />
              </div>
              <div>
                <label className="label">Password</label>
                <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="input" />
              </div>
            </>
          )}

          {/* Signup Mode */}
          {!isLoginMode && (
            <>
              {!otpSent ? (
                <>
                  <div>
                    <label className="label">Full Name</label>
                    <input type="text" required value={name} onChange={e => setName(e.target.value)} className="input" />
                  </div>
                  <div>
                    <label className="label">College Email</label>
                    <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="example@ch.students.amrita.edu" className="input" />
                  </div>
                  <button type="button" onClick={handleSendOTP} disabled={loading} className="btn btn-primary">
                    {loading ? 'Sending...' : 'Verify Email'}
                  </button>
                </>
              ) : (
                <>
                  <div style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666' }}>
                    OTP sent to {email}
                  </div>
                  <div>
                    <label className="label">Enter OTP</label>
                    <input type="text" required value={otpCode} onChange={e => setOtpCode(e.target.value)} maxLength={4} className="input" placeholder="0000" />
                  </div>
                  <div>
                    <label className="label">Set Password</label>
                    <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="input" />
                  </div>
                </>
              )}
            </>
          )}

          {(isLoginMode || otpSent) && (
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? 'Processing...' : (isLoginMode ? 'Login' : 'Create Account')}
            </button>
          )}
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
          <button
            onClick={() => { setIsLoginMode(!isLoginMode); setError(''); setOtpSent(false); }}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', textDecoration: 'underline' }}>
            {isLoginMode ? 'New User? Create Account' : 'Existing User? Login'}
          </button>
        </div>

        <div style={{ marginTop: '2rem', borderTop: '1px solid #eee', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p style={{ fontSize: '0.8rem', color: '#888', textAlign: 'center' }}>
            For Staff Login use: staff1@kitchen.com (Pass: 123)
          </p>
          <div style={{ textAlign: 'center' }}>
            <a href="/team" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
              Meet the Team →
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
