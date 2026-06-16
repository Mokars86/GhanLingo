import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Baby, User, ArrowRight } from 'lucide-react';

export default function ProfileSetup({ setChildMode }) {
  const navigate = useNavigate();
  const [mode, setLocalMode] = useState('adult');
  const [language, setLanguage] = useState('Twi');
  const [level, setLevel] = useState('Beginner');

  const handleComplete = () => {
    localStorage.setItem('primaryLanguage', language);
    localStorage.setItem('proficiencyLevel', level);
    setChildMode(mode === 'child');
    navigate('/dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px', color: 'var(--text)' }}>
      
      <div style={{ background: 'var(--card-bg)', backdropFilter: 'blur(24px)', border: '1px solid var(--card-border)', padding: '32px 24px', borderRadius: '32px', maxWidth: '400px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: 'var(--shadow-md)' }}>
        <img src="/Logo.png" alt="GhanaLingo Logo" style={{ width: '80px', height: '80px', objectFit: 'contain', marginBottom: '20px', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.1))' }} />
        
        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px', color: 'var(--text)', textAlign: 'center' }}>Set Up Profile</h2>
        <p style={{ color: 'var(--text-light)', marginBottom: '32px', textAlign: 'center', fontSize: '1rem' }}>Tailor your learning experience.</p>

        {/* Audience Mode */}
        <div style={{ width: '100%', marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '12px', fontSize: '1rem', color: 'var(--primary)' }}>Audience Mode</h3>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              className="hover-scale"
              style={{ flex: 1, padding: '16px', borderRadius: '16px', border: mode === 'adult' ? '2px solid var(--primary)' : '1px solid var(--card-border)', background: mode === 'adult' ? 'var(--primary-light)' : 'var(--bg)', color: 'var(--text)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s ease' }}
              onClick={() => setLocalMode('adult')}
            >
              <User size={24} color={mode === 'adult' ? 'var(--primary)' : 'var(--text-light)'} /> 
              <span style={{ fontWeight: mode === 'adult' ? '700' : '500' }}>Adult</span>
            </button>
            <button 
              className="hover-scale"
              style={{ flex: 1, padding: '16px', borderRadius: '16px', border: mode === 'child' ? '2px solid var(--primary)' : '1px solid var(--card-border)', background: mode === 'child' ? 'var(--primary-light)' : 'var(--bg)', color: 'var(--text)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s ease' }}
              onClick={() => setLocalMode('child')}
            >
              <Baby size={24} color={mode === 'child' ? 'var(--primary)' : 'var(--text-light)'} /> 
              <span style={{ fontWeight: mode === 'child' ? '700' : '500' }}>Child</span>
            </button>
          </div>
        </div>

        {/* Primary Language */}
        <div style={{ width: '100%', marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '12px', fontSize: '1rem', color: 'var(--primary)' }}>Primary Language</h3>
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            style={{ width: '100%', padding: '16px', borderRadius: '16px', border: '1px solid var(--card-border)', background: 'var(--bg)', color: 'var(--text)', fontSize: '1rem', outline: 'none', cursor: 'pointer' }}
          >
            <option value="Twi" style={{ color: 'inherit' }}>Twi</option>
            <option value="Ewe" style={{ color: 'inherit' }}>Ewe</option>
            <option value="Ga" style={{ color: 'inherit' }}>Ga</option>
            <option value="Fante" style={{ color: 'inherit' }}>Fante</option>
            <option value="Dagbani" style={{ color: 'inherit' }}>Dagbani</option>
          </select>
        </div>

        {/* Proficiency Level */}
        <div style={{ width: '100%', marginBottom: '32px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '1rem', color: 'var(--primary)' }}>Proficiency Level</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {['Beginner', 'Intermediate', 'Advanced'].map(l => (
              <label key={l} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', padding: '16px', borderRadius: '16px', background: level === l ? 'var(--primary-light)' : 'var(--bg)', border: level === l ? '1px solid var(--primary)' : '1px solid var(--card-border)', transition: 'all 0.2s ease' }}>
                <input 
                  type="radio" 
                  name="level" 
                  checked={level === l} 
                  onChange={() => setLevel(l)} 
                  style={{ width: '18px', height: '18px', accentColor: 'var(--secondary)' }}
                />
                <span style={{ fontSize: '1rem', fontWeight: level === l ? '600' : '500', color: 'var(--text)' }}>{l}</span>
              </label>
            ))}
          </div>
        </div>

        <button className="hover-scale" style={{ width: '100%', background: 'var(--secondary)', color: '#ffffff', border: 'none', padding: '16px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: 'var(--shadow-sm)' }} onClick={handleComplete}>
          Complete Setup <ArrowRight size={20} />
        </button>

      </div>
    </div>
  );
}
