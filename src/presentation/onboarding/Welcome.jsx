import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      color: 'var(--text)',
      textAlign: 'center'
    }}>
      <div style={{
        background: 'var(--card-bg)',
        backdropFilter: 'blur(24px)',
        border: '1px solid var(--card-border)',
        padding: '40px 24px',
        borderRadius: '32px',
        maxWidth: '400px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxShadow: 'var(--shadow-md)'
      }}>
        <img 
          src="/Logo.png" 
          alt="GhanaLingo Logo" 
          style={{ width: '140px', height: '140px', objectFit: 'contain', marginBottom: '24px', filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.1))' }} 
        />
        
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '12px', color: 'var(--text)', letterSpacing: '-0.5px' }}>GhanaLingo</h1>
        <p style={{ marginBottom: '40px', fontSize: '1.1rem', color: 'var(--text-light)', lineHeight: '1.5' }}>
          Learn the language, explore the heritage, and connect with the culture.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
          <button 
            className="hover-scale"
            style={{ background: 'var(--primary)', color: '#fff', border: 'none', padding: '16px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }} 
            onClick={() => navigate('/signup')}
          >
            Create an Account
          </button>
          
          <button 
            className="hover-scale"
            style={{ background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--card-border)', padding: '16px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }} 
            onClick={() => navigate('/login')}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
