import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowLeft } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px', color: 'var(--text)' }}>
      
      <button onClick={() => navigate(-1)} style={{ position: 'absolute', top: '16px', left: '16px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text)', boxShadow: 'var(--shadow-sm)' }}>
        <ArrowLeft size={20} />
      </button>

      <div style={{ background: 'var(--card-bg)', backdropFilter: 'blur(24px)', border: '1px solid var(--card-border)', padding: '32px 24px', borderRadius: '32px', maxWidth: '400px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: 'var(--shadow-md)' }}>
        <img src="/Logo.png" alt="GhanaLingo Logo" style={{ width: '100px', height: '100px', objectFit: 'contain', marginBottom: '20px', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.1))' }} />
        
        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px', color: 'var(--text)', textAlign: 'center' }}>Welcome Back</h2>
        <p style={{ color: 'var(--text-light)', marginBottom: '32px', textAlign: 'center', fontSize: '1rem' }}>Sign in to continue your learning journey.</p>

        {error && (
          <div style={{ background: 'rgba(211, 29, 51, 0.1)', border: '1px solid #D31D33', color: '#D31D33', padding: '12px', borderRadius: '12px', marginBottom: '24px', width: '100%', fontSize: '0.9rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <Mail size={20} color="var(--text-light)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%', padding: '16px 16px 16px 48px', borderRadius: '16px', border: '1px solid var(--card-border)', background: 'var(--bg)', color: 'var(--text)', fontSize: '1rem', outline: 'none' }} />
          </div>
          
          <div style={{ position: 'relative' }}>
            <Lock size={20} color="var(--text-light)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%', padding: '16px 16px 16px 48px', borderRadius: '16px', border: '1px solid var(--card-border)', background: 'var(--bg)', color: 'var(--text)', fontSize: '1rem', outline: 'none' }} />
          </div>

          <button type="submit" disabled={loading} className="hover-scale" style={{ background: 'var(--primary)', color: '#fff', border: 'none', padding: '16px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', marginTop: '16px', opacity: loading ? 0.7 : 1, boxShadow: 'var(--shadow-sm)' }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <button type="button" className="hover-scale" onClick={() => navigate('/dashboard')} style={{ background: 'transparent', color: 'var(--text-light)', border: '1px solid var(--card-border)', padding: '14px', borderRadius: '16px', fontSize: '1rem', fontWeight: '500', cursor: 'pointer', marginTop: '4px' }}>
            Continue as Guest
          </button>
        </form>

        <p style={{ marginTop: '28px', color: 'var(--text-light)', fontSize: '0.95rem' }}>
          Don't have an account? <span onClick={() => navigate('/signup')} style={{ color: 'var(--primary)', fontWeight: '600', cursor: 'pointer' }}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}
