import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #0A3B66 0%, #051F38 100%)', 
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      color: '#ffffff',
      textAlign: 'center'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)',
        padding: '40px 24px',
        borderRadius: '32px',
        maxWidth: '400px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxShadow: '0 24px 48px rgba(0,0,0,0.4)'
      }}>
        <img 
          src="/Logo.png" 
          alt="GhanaLingo Logo" 
          style={{ width: '160px', height: '160px', objectFit: 'cover', marginBottom: '24px', borderRadius: '50%', border: '4px solid #F4C118', boxShadow: '0 8px 24px rgba(244, 193, 24, 0.3)' }} 
        />
        
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '12px', color: '#ffffff', letterSpacing: '-0.5px' }}>GhanaLingo</h1>
        <p style={{ marginBottom: '40px', fontSize: '1.1rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.5' }}>
          Learn the language, explore the heritage, and connect with the culture.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
          <button 
            className="hover-scale"
            style={{ background: '#F4C118', color: '#0A3B66', border: 'none', padding: '16px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(244, 193, 24, 0.3)' }} 
            onClick={() => navigate('/signup')}
          >
            Create an Account
          </button>
          
          <button 
            className="hover-scale"
            style={{ background: '#D31D33', color: '#ffffff', border: 'none', padding: '16px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(211, 29, 51, 0.3)' }} 
            onClick={() => navigate('/login')}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
