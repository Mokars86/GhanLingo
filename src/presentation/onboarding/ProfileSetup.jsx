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
    <div style={{ background: 'linear-gradient(135deg, #0A3B66 0%, #051F38 100%)', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', color: '#ffffff' }}>
      
      <div style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', padding: '40px 24px', borderRadius: '32px', maxWidth: '400px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 24px 48px rgba(0,0,0,0.4)' }}>
        <img src="/Logo.png" alt="GhanaLingo Logo" style={{ width: '64px', height: '64px', objectFit: 'cover', marginBottom: '24px', borderRadius: '50%', border: '2px solid #128945' }} />
        
        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px', color: '#ffffff', textAlign: 'center' }}>Set Up Profile</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '32px', textAlign: 'center' }}>Tailor your learning experience.</p>

        {/* Audience Mode */}
        <div style={{ width: '100%', marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '12px', fontSize: '1rem', color: '#F4C118' }}>Audience Mode</h3>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button 
              className="hover-scale"
              style={{ flex: 1, padding: '16px', borderRadius: '16px', border: mode === 'adult' ? '2px solid #F4C118' : '1px solid rgba(255,255,255,0.2)', background: mode === 'adult' ? 'rgba(244, 193, 24, 0.1)' : 'rgba(0,0,0,0.2)', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
              onClick={() => setLocalMode('adult')}
            >
              <User size={24} color={mode === 'adult' ? '#F4C118' : '#fff'} /> 
              <span style={{ fontWeight: mode === 'adult' ? 'bold' : 'normal' }}>Adult</span>
            </button>
            <button 
              className="hover-scale"
              style={{ flex: 1, padding: '16px', borderRadius: '16px', border: mode === 'child' ? '2px solid #F4C118' : '1px solid rgba(255,255,255,0.2)', background: mode === 'child' ? 'rgba(244, 193, 24, 0.1)' : 'rgba(0,0,0,0.2)', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
              onClick={() => setLocalMode('child')}
            >
              <Baby size={24} color={mode === 'child' ? '#F4C118' : '#fff'} /> 
              <span style={{ fontWeight: mode === 'child' ? 'bold' : 'normal' }}>Child</span>
            </button>
          </div>
        </div>

        {/* Primary Language */}
        <div style={{ width: '100%', marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '12px', fontSize: '1rem', color: '#F4C118' }}>Primary Language</h3>
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            style={{ width: '100%', padding: '16px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)', color: '#fff', fontSize: '1rem', outline: 'none', appearance: 'none', cursor: 'pointer' }}
          >
            <option value="Twi" style={{ color: '#000' }}>Twi</option>
            <option value="Ewe" style={{ color: '#000' }}>Ewe</option>
            <option value="Ga" style={{ color: '#000' }}>Ga</option>
            <option value="Fante" style={{ color: '#000' }}>Fante</option>
            <option value="Dagbani" style={{ color: '#000' }}>Dagbani</option>
          </select>
        </div>

        {/* Proficiency Level */}
        <div style={{ width: '100%', marginBottom: '32px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '1rem', color: '#F4C118' }}>Proficiency Level</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['Beginner', 'Intermediate', 'Advanced'].map(l => (
              <label key={l} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', padding: '12px 16px', borderRadius: '12px', background: level === l ? 'rgba(255,255,255,0.1)' : 'transparent', border: level === l ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent' }}>
                <input 
                  type="radio" 
                  name="level" 
                  checked={level === l} 
                  onChange={() => setLevel(l)} 
                  style={{ width: '20px', height: '20px', accentColor: '#D31D33' }}
                />
                <span style={{ fontSize: '1.1rem', fontWeight: level === l ? '600' : 'normal' }}>{l}</span>
              </label>
            ))}
          </div>
        </div>

        <button className="hover-scale" style={{ width: '100%', background: '#128945', color: '#ffffff', border: 'none', padding: '16px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(18, 137, 69, 0.3)' }} onClick={handleComplete}>
          Complete Setup <ArrowRight size={20} />
        </button>

      </div>
    </div>
  );
}
