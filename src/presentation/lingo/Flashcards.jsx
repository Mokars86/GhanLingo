import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { PlayCircle, PauseCircle, RotateCcw, ArrowLeft, Loader2, CheckCircle2, Lock } from 'lucide-react';
import { LANGUAGE_MODULES } from '../../lib/lingoData';
import { updateUserProgress } from '../../lib/dashboardService';
import { supabase } from '../../lib/supabase';

export default function Flashcards() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const lang = searchParams.get('lang') || localStorage.getItem('primaryLanguage') || 'Twi';
  
  const [module, setModule] = useState(null);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [synth, setSynth] = useState(null);
  const [saving, setSaving] = useState(false);
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    // Check auth session
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    // Find the requested module in the correct language
    const langModules = LANGUAGE_MODULES[lang] || LANGUAGE_MODULES['Twi'];
    const foundModule = langModules.find(m => m.id === id);
    if (foundModule) {
      setModule(foundModule);
    }
    
    if ('speechSynthesis' in window) {
      setSynth(window.speechSynthesis);
    }
  }, [id, lang]);

  const speakText = (text) => {
    if (!synth) return;
    
    // Stop any ongoing speech
    synth.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to find a classic female voice available in the browser
    const voices = synth.getVoices();
    const femaleVoice = voices.find(v => 
      v.name.includes('Female') || 
      v.name.includes('Zira') || 
      v.name.includes('Samantha') || 
      v.name.includes('Victoria') ||
      v.name.includes('Microsoft Hazel') ||
      (v.lang.startsWith('en') && v.name.includes('Google UK English Female'))
    );

    if (femaleVoice) {
      utterance.voice = femaleVoice;
    } else {
      utterance.lang = 'en-US'; // Fallback
    }
    
    utterance.rate = 0.8; // Slow down for clarity
    
    utterance.onstart = () => setPlaying(true);
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);
    
    synth.speak(utterance);
  };

  const handlePlay = () => {
    if (!module) return;
    const currentWord = module.words[currentWordIndex];
    speakText(currentWord.twi);
  };

  const handleNext = async () => {
    if (currentWordIndex === module.words.length - 1) {
      // Finish module
      if (session) {
        // Only save progress for authenticated users
        setSaving(true);
        await updateUserProgress(50, 5);
        setSaving(false);
      }
      navigate('/dashboard');
    } else {
      setAnswered(null);
      setCurrentWordIndex((prev) => (prev + 1) % module.words.length);
    }
  };

  // Session still loading
  if (session === undefined) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <Loader2 size={48} className="spin" color="var(--primary)" />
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
          <h2 style={{ color: '#fff', fontSize: '1.6rem', fontWeight: '800', marginBottom: '12px' }}>Lesson Locked</h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '32px' }}>
            Sign in or create an account to access lessons, hear pronunciations, and track your XP!
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="hover-scale" onClick={() => navigate('/signup')} style={{ background: '#F4C118', color: '#0A3B66', border: 'none', padding: '14px', borderRadius: '14px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer' }}>Create a Free Account</button>
            <button className="hover-scale" onClick={() => navigate('/login')} style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', padding: '14px', borderRadius: '14px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>Sign In</button>
          </div>
        </div>
      </div>
    );
  }

  if (!module) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <Loader2 size={48} className="spin" color="var(--primary)" />
      </div>
    );
  }

  const currentWord = module.words[currentWordIndex];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)' }}>
          <ArrowLeft size={24} />
        </button>
        <div style={{ flex: 1 }}>
          <h2 className="heading-2" style={{ marginBottom: 2 }}>{module.title}</h2>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 'bold', textTransform: 'uppercase' }}>
            Word {currentWordIndex + 1} of {module.words.length}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ height: '6px', background: 'var(--card-border)', borderRadius: '3px', marginBottom: '24px', overflow: 'hidden' }}>
        <div style={{ width: `${((currentWordIndex + 1) / module.words.length) * 100}%`, height: '100%', background: module.color, transition: 'width 0.3s' }}></div>
      </div>

      {/* Flashcard Area */}
      <div 
        className="glass-panel" 
        style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          padding: '40px 20px', 
          textAlign: 'center', 
          marginBottom: '24px', 
          borderTop: `4px solid ${module.color}`,
          background: 'var(--card-bg)' 
        }}
      >
        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '16px', fontWeight: '500' }}>
          {currentWord.english}
        </p>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: module.color, marginBottom: '32px', lineHeight: '1.2' }}>
          {currentWord.twi}
        </h1>
        
        {/* Play Audio Button */}
        <div style={{ display: 'flex', gap: '24px', color: module.color }}>
          <button 
            style={{ 
              background: 'none', border: 'none', cursor: 'pointer', color: 'inherit',
              transform: playing ? 'scale(1.1)' : 'scale(1)', transition: 'all 0.2s' 
            }} 
            onClick={handlePlay}
            title="Listen to pronunciation"
          >
            {playing ? <PauseCircle size={64} /> : <PlayCircle size={64} />}
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)' }} onClick={handlePlay} title="Replay">
            <RotateCcw size={32} style={{ marginTop: '16px' }} />
          </button>
        </div>
      </div>

      {/* Quiz Area */}
      <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1.1rem', fontWeight: '600' }}>Quiz: What does this mean?</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {currentWord.options.map((opt, idx) => {
            const isSelected = answered === idx;
            const isCorrect = idx === currentWord.correct;
            
            // Determine styles based on answer state
            let btnClass = 'btn-secondary';
            let icon = null;
            
            if (answered !== null) {
              if (isCorrect) {
                btnClass = 'btn-primary';
                icon = <CheckCircle2 size={20} />;
              } else if (isSelected && !isCorrect) {
                btnClass = 'btn-secondary'; // Could add a red danger class, but keeping it simple
              }
            }

            return (
              <button 
                key={idx}
                className={`btn ${btnClass}`} 
                style={{ 
                  justifyContent: 'space-between', 
                  padding: '16px',
                  opacity: answered !== null && !isCorrect && !isSelected ? 0.5 : 1,
                  border: isSelected && !isCorrect ? '2px solid red' : '',
                  color: isSelected && !isCorrect ? 'red' : ''
                }}
                onClick={() => answered === null && setAnswered(idx)}
                disabled={answered !== null}
              >
                <span style={{ fontWeight: '500' }}>{opt}</span>
                {icon}
              </button>
            );
          })}
        </div>
      </div>

      {/* Next Button */}
      {answered !== null && (
        <button 
          className="btn hover-scale" 
          style={{ width: '100%', padding: '16px', background: module.color, color: '#fff', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '12px', border: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          onClick={handleNext}
          disabled={saving}
        >
          {saving ? <Loader2 className="spin" size={24} /> : (currentWordIndex === module.words.length - 1 ? 'Finish Module & Save Progress' : 'Continue')}
        </button>
      )}
    </div>
  );
}
