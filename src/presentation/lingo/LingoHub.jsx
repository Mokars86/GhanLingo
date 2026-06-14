import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Handshake, Hash, Users, Coffee, Map, Calendar, Palette, Accessibility, Lock, ChevronDown } from 'lucide-react';
import { LANGUAGE_MODULES, SUPPORTED_LANGUAGES } from '../../lib/lingoData';
import { supabase } from '../../lib/supabase';

const getIcon = (name, color) => {
  const props = { size: 32, color };
  switch (name) {
    case 'Handshake': return <Handshake {...props} />;
    case 'Hash': return <Hash {...props} />;
    case 'Users': return <Users {...props} />;
    case 'Coffee': return <Coffee {...props} />;
    case 'Map': return <Map {...props} />;
    case 'Calendar': return <Calendar {...props} />;
    case 'Palette': return <Palette {...props} />;
    case 'Accessibility': return <Accessibility {...props} />;
    default: return <Handshake {...props} />;
  }
};

export default function LingoHub() {
  const navigate = useNavigate();
  const [session, setSession] = useState(undefined);
  const [selectedLanguage, setSelectedLanguage] = useState(
    () => localStorage.getItem('primaryLanguage') || 'Twi'
  );
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });
  }, []);

  const handleLanguageSelect = (langId) => {
    setSelectedLanguage(langId);
    localStorage.setItem('primaryLanguage', langId);
    setShowLanguagePicker(false);
  };

  // Loading
  if (session === undefined) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '3px solid var(--primary)', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
      </div>
    );
  }

  // Guest Wall
  if (!session) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', textAlign: 'center', padding: '24px' }}>
        <div style={{ background: 'linear-gradient(135deg, #0A3B66 0%, #051F38 100%)', borderRadius: '32px', padding: '40px 24px', maxWidth: '360px', width: '100%', boxShadow: '0 24px 48px rgba(0,0,0,0.2)' }}>
          <div style={{ background: 'rgba(244, 193, 24, 0.15)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', border: '2px solid #F4C118' }}>
            <Lock size={36} color="#F4C118" />
          </div>
          <img src="/Logo.png" alt="GhanaLingo" style={{ width: '64px', height: '64px', borderRadius: '50%', marginBottom: '20px', border: '2px solid rgba(255,255,255,0.2)' }} />
          <h2 style={{ color: '#fff', fontSize: '1.6rem', fontWeight: '800', marginBottom: '12px' }}>Unlock Lingo Hub</h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '32px' }}>
            Create a free account to start learning Twi, Ewe, Ga, Dagbani, and more!
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="hover-scale" onClick={() => navigate('/signup')} style={{ background: '#F4C118', color: '#0A3B66', border: 'none', padding: '14px', borderRadius: '14px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer' }}>
              Create a Free Account
            </button>
            <button className="hover-scale" onClick={() => navigate('/login')} style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', padding: '14px', borderRadius: '14px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>
              Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentLang = SUPPORTED_LANGUAGES.find(l => l.id === selectedLanguage) || SUPPORTED_LANGUAGES[0];
  const modules = LANGUAGE_MODULES[selectedLanguage] || LANGUAGE_MODULES['Twi'];

  return (
    <div style={{ paddingBottom: '80px' }}>

      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 className="heading-2" style={{ marginBottom: '4px' }}>Lingo Hub</h2>
        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Choose a language and start learning.</p>
      </div>

      {/* Language Selector */}
      <div style={{ marginBottom: '24px', position: 'relative' }}>
        <button
          onClick={() => setShowLanguagePicker(!showLanguagePicker)}
          className="glass-panel hover-scale"
          style={{ width: '100%', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', background: 'var(--card-bg)', border: '2px solid var(--primary)', borderRadius: '16px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.8rem' }}>{currentLang.flag}</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text)' }}>{currentLang.name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>{currentLang.region}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', background: 'var(--primary)', color: '#fff', padding: '4px 10px', borderRadius: '20px', fontWeight: '600' }}>
              {modules.length} Modules
            </span>
            <ChevronDown size={20} color="var(--primary)" style={{ transform: showLanguagePicker ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }} />
          </div>
        </button>

        {/* Dropdown */}
        {showLanguagePicker && (
          <div className="glass-panel" style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0, zIndex: 50, padding: '8px', borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }}>
            {SUPPORTED_LANGUAGES.map(lang => (
              <div
                key={lang.id}
                onClick={() => handleLanguageSelect(lang.id)}
                className="hover-scale"
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderRadius: '12px', cursor: 'pointer',
                  background: selectedLanguage === lang.id ? 'var(--primary-light)' : 'transparent',
                  border: selectedLanguage === lang.id ? '1px solid var(--primary)' : '1px solid transparent',
                  marginBottom: '4px',
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{lang.flag}</span>
                <div>
                  <div style={{ fontWeight: '600', color: selectedLanguage === lang.id ? 'var(--primary)' : 'var(--text)' }}>{lang.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>{lang.region} • {(LANGUAGE_MODULES[lang.id] || []).length} modules</div>
                </div>
                {selectedLanguage === lang.id && (
                  <div style={{ marginLeft: 'auto', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Module List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {modules.map((module) => (
          <div
            key={module.id}
            className="glass-panel hover-scale"
            style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', borderLeft: `4px solid ${module.color}` }}
            onClick={() => navigate(`/lingo/learn/${module.id}?lang=${selectedLanguage}`)}
          >
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: `${module.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {getIcon(module.iconName, module.color)}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '2px', color: 'var(--text)' }}>{module.title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                {module.words.length} Words • {module.estimatedMinutes} Mins
              </p>
            </div>
            <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--card-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--text)', border: '1px solid var(--card-border)', flexShrink: 0 }}>
              ›
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
