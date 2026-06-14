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
    <div style={{ background: 'linear-gradient(135deg, #0A3B66 0%, #051F38 100%)', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', color: '#ffffff' }}>
      
      <button onClick={() => navigate(-1)} style={{ position: 'absolute', top: '24px', left: '24px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
        <ArrowLeft size={20} />
      </button>

      <div style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', padding: '40px 24px', borderRadius: '32px', maxWidth: '400px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 24px 48px rgba(0,0,0,0.4)' }}>
        <img src="/Logo.png" alt="GhanaLingo Logo" style={{ width: '80px', height: '80px', objectFit: 'cover', marginBottom: '24px', borderRadius: '50%', border: '2px solid #F4C118' }} />
        
        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px', color: '#ffffff' }}>Welcome Back</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '32px', textAlign: 'center' }}>Sign in to continue your learning journey.</p>

        {error && (
          <div style={{ background: 'rgba(211, 29, 51, 0.1)', border: '1px solid #D31D33', color: '#ffb3b3', padding: '12px', borderRadius: '12px', marginBottom: '24px', width: '100%', fontSize: '0.9rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <Mail size={20} color="rgba(255,255,255,0.5)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%', padding: '16px 16px 16px 48px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)', color: '#fff', fontSize: '1rem', outline: 'none' }} />
          </div>
          
          <div style={{ position: 'relative' }}>
            <Lock size={20} color="rgba(255,255,255,0.5)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%', padding: '16px 16px 16px 48px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)', color: '#fff', fontSize: '1rem', outline: 'none' }} />
          </div>

          <button type="submit" disabled={loading} className="hover-scale" style={{ background: '#F4C118', color: '#0A3B66', border: 'none', padding: '16px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', marginTop: '16px', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <button type="button" className="hover-scale" onClick={() => navigate('/dashboard')} style={{ background: 'transparent', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.15)', padding: '14px', borderRadius: '16px', fontSize: '0.95rem', fontWeight: '500', cursor: 'pointer', marginTop: '4px' }}>
            Continue as Guest
          </button>
        </form>

        <p style={{ marginTop: '24px', color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>
          Don't have an account? <span onClick={() => navigate('/signup')} style={{ color: '#F4C118', fontWeight: '600', cursor: 'pointer' }}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}
