import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Map, Scale, CloudOff, CloudLightning, Flame, ArrowRight, Lightbulb, Clock, Users, Loader2, MessageSquareQuote, PlayCircle, Star, Rocket, MapPin, Shield, Book, Sparkles, Utensils } from 'lucide-react';
import { fetchDashboardData } from '../../lib/dashboardService';
import { PROVERBS } from '../../lib/proverbData';

export default function Dashboard({ childMode, setChildMode }) {
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [offlineUpdates] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const dashboardData = await fetchDashboardData();
      setData(dashboardData);
      setLoading(false);
    };
    
    loadData();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', color: 'var(--primary)' }}>
        <Loader2 size={48} className="spin" style={{ marginBottom: '16px' }} />
        <p style={{ fontWeight: '500' }}>Loading Dashboard...</p>
      </div>
    );
  }

  const { profile, progress, daily, isGuest } = data;
  const firstName = profile.full_name.split(' ')[0];

  const preferredLanguage = localStorage.getItem('primaryLanguage') || 'Twi';
  const proficiencyLevel = localStorage.getItem('proficiencyLevel') || 'Beginner';

  const getDayOfYear = () => Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  const dailyProverb = PROVERBS[getDayOfYear() % PROVERBS.length];

  const kidFacts = [
    "Ghana means 'Warrior King' in the ancient Soninke language! 👑",
    "The Ghana flag has Red, Gold, Green, and a Black Star! 🌟",
    "Lake Volta in Ghana is the largest artificial lake in the world! 💧",
    "Anansi the Spider stories originated right here in Ghana! 🕷️",
    "Ghana is the second largest producer of Cocoa in the world. Yum! 🍫"
  ];
  const dailyFact = kidFacts[getDayOfYear() % kidFacts.length];

  const renderAdultDashboard = () => (
    <>
      {/* Today's Byte-Sized Lesson CTA */}
      <div 
        className="glass-panel hover-scale mb-lg" 
        style={{ padding: '24px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        onClick={() => navigate('/lingo/learn/greetings')}
      >
        <div>
          <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8, fontWeight: 'bold' }}>Today's Lesson</span>
          <h3 style={{ fontSize: '1.2rem', marginTop: '4px', marginBottom: '8px' }}>{daily.lesson_title}</h3>
          <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>{daily.lesson_subtitle}</p>
        </div>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <ArrowRight size={24} color={'var(--primary)'} />
        </div>
      </div>

      <h3 style={{ marginBottom: '16px', fontSize: '1.2rem', color: 'inherit' }}>Your Dashboard</h3>

      <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
        {/* Lingo Hub Card */}
        <div className="glass-panel hover-scale" style={{ padding: '20px', cursor: 'pointer', borderLeft: '4px solid var(--primary)', display: 'flex', flexDirection: 'column' }} onClick={() => navigate('/lingo')}>
          <div className="flex-between mb-sm">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ padding: '10px', borderRadius: '12px', background: 'var(--primary-light)' }}>
                <BookOpen size={24} color="var(--primary)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Lingo Hub</h4>
                <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 'bold', textTransform: 'uppercase', marginTop: '2px' }}>
                  {preferredLanguage} Track
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--primary)' }}>{progress.lingo_completion_percentage || 0}%</span>
              <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>Completed</div>
            </div>
          </div>
          
          <div style={{ height: '6px', background: 'var(--card-border)', borderRadius: '3px', overflow: 'hidden', margin: '12px 0' }}>
            <div style={{ width: `${progress.lingo_completion_percentage || 0}%`, height: '100%', background: 'var(--primary)', borderRadius: '3px', transition: 'width 1s ease-out' }}></div>
          </div>

          <div style={{ background: 'var(--bg)', padding: '12px', borderRadius: '8px', marginTop: '4px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <MessageSquareQuote size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Word of the Day</span>
              <p style={{ fontSize: '0.95rem', marginTop: '2px', fontWeight: '600' }}>Akwaaba <span style={{ fontWeight: 'normal', opacity: 0.8 }}>— Welcome</span></p>
            </div>
          </div>

          <button 
            className="btn btn-primary" 
            style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px' }}
            onClick={(e) => { e.stopPropagation(); navigate('/lingo/learn/greetings'); }}
          >
            <PlayCircle size={18} /> Resume: Greetings
          </button>
        </div>

        {/* Heritage Trail Card */}
        <div className="glass-panel hover-scale" style={{ padding: '0', cursor: 'pointer', overflow: 'hidden' }} onClick={() => navigate('/heritage')}>
          <div style={{ height: '100px', background: 'url(https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=600)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', padding: '12px 16px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', color: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Map size={18} />
                <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Heritage Trail</h4>
              </div>
              <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>Explore Cape Coast Castle today</p>
            </div>
          </div>
        </div>

        {/* Civic Corner Card */}
        <div className="glass-panel hover-scale" style={{ padding: '20px', cursor: 'pointer', borderLeft: '4px solid var(--tertiary)' }} onClick={() => navigate('/civics')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(235, 87, 87, 0.1)' }}>
              <Scale size={24} color="var(--tertiary)" />
            </div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Civic Corner</h4>
          </div>
          <div style={{ background: 'var(--bg)', padding: '12px', borderRadius: '8px', marginTop: '12px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <Lightbulb size={20} color="var(--secondary)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--secondary)' }}>Know Your Rights</span>
              <p style={{ fontSize: '0.85rem', marginTop: '2px', lineHeight: '1.4' }}>Article 21 guarantees freedom of speech and expression...</p>
            </div>
          </div>
        </div>

        {/* Ghana History Card */}
        <div className="glass-panel hover-scale" style={{ padding: '20px', cursor: 'pointer', borderLeft: '4px solid #8b5cf6' }} onClick={() => navigate('/heritage/history')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.1)' }}>
              <Clock size={24} color="#8b5cf6" />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Ghana History</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>From pre-colonial times to date</p>
            </div>
          </div>
        </div>

        {/* Ghana Presidents Card */}
        <div className="glass-panel hover-scale" style={{ padding: '20px', cursor: 'pointer', borderLeft: '4px solid #f59e0b' }} onClick={() => navigate('/heritage/presidents')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.1)' }}>
              <Users size={24} color="#f59e0b" />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Ghana Presidents</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Biographies of past leaders</p>
            </div>
          </div>
        </div>

        {/* Adinkra Symbols Card */}
        <div className="glass-panel hover-scale" style={{ padding: '20px', cursor: 'pointer', borderLeft: '4px solid #10b981' }} onClick={() => navigate('/heritage/adinkra')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)' }}>
              <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem', color: '#10b981' }}>⌘</div>
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Adinkra Symbols</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Visual language & philosophy</p>
            </div>
          </div>
        </div>

        {/* Ghana Foods Card */}
        <div className="glass-panel hover-scale" style={{ padding: '20px', cursor: 'pointer', borderLeft: '4px solid #ef4444' }} onClick={() => navigate('/heritage/foods')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)' }}>
              <Utensils size={24} color="#ef4444" />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Ghana Foods</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Staples, soups & snacks</p>
            </div>
          </div>
        </div>

        {/* Ghana Map Card */}
        <div className="glass-panel hover-scale" style={{ padding: '20px', cursor: 'pointer', borderLeft: '4px solid #0ea5e9', background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(6,182,212,0.05) 100%)' }} onClick={() => navigate('/heritage/map')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(14, 165, 233, 0.15)' }}>
              <MapPin size={24} color="#0ea5e9" />
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Ghana Map</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>16 regions & their resources</p>
            </div>
            <span style={{ fontSize: '0.75rem', background: '#0ea5e9', color: '#fff', padding: '3px 8px', borderRadius: '12px', fontWeight: '700' }}>NEW</span>
          </div>
        </div>

      </div>

      {/* Daily Local Phrase */}
      <div style={{ textAlign: 'center', padding: '24px 16px', background: 'var(--primary-light)', borderRadius: '16px' }}>
        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)', fontWeight: 'bold' }}>Abɛbuo of the Day</span>
        <h4 style={{ fontSize: '1.1rem', margin: '12px 0 8px', fontStyle: 'italic', lineHeight: '1.4' }}>"{dailyProverb.text}"</h4>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{dailyProverb.meaning}</p>
      </div>
    </>
  );

  const renderKidDashboard = () => (
    <>
      <div 
        className="glass-panel hover-scale mb-lg" 
        style={{ padding: '24px', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '24px' }}
        onClick={() => navigate('/lingo/learn/greetings')}
      >
        <div>
          <span style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.9, fontWeight: '800' }}>Today's Quest!</span>
          <h3 style={{ fontSize: '1.6rem', marginTop: '8px', marginBottom: '8px', fontWeight: '900' }}>Learn Greetings</h3>
          <p style={{ fontSize: '1rem', opacity: 0.9 }}>Earn 50 XP today! 🌟</p>
        </div>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <Rocket size={32} color={'#fff'} />
        </div>
      </div>

      <h3 style={{ marginBottom: '20px', fontSize: '1.6rem', color: 'var(--primary)', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Sparkles size={24} color="#f59e0b" /> Let's Explore!
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        
        {/* Learn Words */}
        <div className="hover-scale" style={{ background: '#3b82f6', borderRadius: '24px', padding: '24px 16px', textAlign: 'center', cursor: 'pointer', color: '#fff', boxShadow: '0 8px 16px rgba(59, 130, 246, 0.3)' }} onClick={() => navigate('/lingo')}>
          <div style={{ background: 'rgba(255,255,255,0.2)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Book size={32} />
          </div>
          <h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '4px' }}>Learn Words</h4>
          <p style={{ fontSize: '0.85rem', opacity: 0.9, fontWeight: '600' }}>Play Games!</p>
        </div>

        {/* Explore Places */}
        <div className="hover-scale" style={{ background: '#f59e0b', borderRadius: '24px', padding: '24px 16px', textAlign: 'center', cursor: 'pointer', color: '#fff', boxShadow: '0 8px 16px rgba(245, 158, 11, 0.3)' }} onClick={() => navigate('/heritage')}>
          <div style={{ background: 'rgba(255,255,255,0.2)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <MapPin size={32} />
          </div>
          <h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '4px' }}>Explore Places</h4>
          <p style={{ fontSize: '0.85rem', opacity: 0.9, fontWeight: '600' }}>Map Magic!</p>
        </div>

        {/* Story Time */}
        <div className="hover-scale" style={{ background: '#8b5cf6', borderRadius: '24px', padding: '24px 16px', textAlign: 'center', cursor: 'pointer', color: '#fff', boxShadow: '0 8px 16px rgba(139, 92, 246, 0.3)' }} onClick={() => navigate('/heritage/history')}>
          <div style={{ background: 'rgba(255,255,255,0.2)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Star size={32} />
          </div>
          <h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '4px' }}>Story Time</h4>
          <p style={{ fontSize: '0.85rem', opacity: 0.9, fontWeight: '600' }}>Heroes & Kings</p>
        </div>

        {/* My Rights */}
        <div className="hover-scale" style={{ background: '#ec4899', borderRadius: '24px', padding: '24px 16px', textAlign: 'center', cursor: 'pointer', color: '#fff', boxShadow: '0 8px 16px rgba(236, 72, 153, 0.3)' }} onClick={() => navigate('/civics')}>
          <div style={{ background: 'rgba(255,255,255,0.2)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Shield size={32} />
          </div>
          <h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '4px' }}>My Rights</h4>
          <p style={{ fontSize: '0.85rem', opacity: 0.9, fontWeight: '600' }}>Super Citizen</p>
        </div>

        {/* Yummy Food (Kid Mode) */}
        <div className="hover-scale" style={{ background: '#ef4444', borderRadius: '24px', padding: '24px 16px', textAlign: 'center', cursor: 'pointer', color: '#fff', boxShadow: '0 8px 16px rgba(239, 68, 68, 0.3)' }} onClick={() => navigate('/heritage/foods')}>
          <div style={{ background: 'rgba(255,255,255,0.2)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Utensils size={32} />
          </div>
          <h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '4px' }}>Yummy Food</h4>
          <p style={{ fontSize: '0.85rem', opacity: 0.9, fontWeight: '600' }}>Fufu & Jollof</p>
        </div>

      </div>

      {/* Did You Know Fact */}
      <div style={{ textAlign: 'center', padding: '24px 16px', background: 'var(--card-bg)', borderRadius: '24px', border: '4px solid #fde047' }}>
        <span style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#f59e0b', fontWeight: '900' }}>Did You Know? 🤔</span>
        <h4 style={{ fontSize: '1.2rem', margin: '16px 0 8px', fontWeight: '700', lineHeight: '1.4', color: 'var(--text)' }}>
          {dailyFact}
        </h4>
      </div>
    </>
  );

  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* --- TOP FOLD --- */}
      {isGuest ? (
        /* Guest Banner */
        <div style={{ marginBottom: '24px' }}>
          <div style={{ background: 'linear-gradient(135deg, #0A3B66 0%, #051F38 100%)', borderRadius: '24px', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img src="/Logo.png" alt="logo" style={{ width: '44px', height: '44px', borderRadius: '50%', border: '2px solid #F4C118' }} />
              <div>
                <h2 style={{ fontSize: '1rem', fontWeight: '700', color: '#fff', marginBottom: '2px' }}>Guest Playground 🎮</h2>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Sign up to save your progress</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/signup')}
              className="hover-scale"
              style={{ background: '#F4C118', color: '#0A3B66', border: 'none', padding: '8px 16px', borderRadius: '12px', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer', whiteSpace: 'nowrap' }}
            >
              Sign Up
            </button>
          </div>
        </div>
      ) : (
        /* Authenticated user top fold */
        <div className="flex-between mb-lg" style={{ alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--primary)', backgroundImage: `url(${profile.avatar_url})`, backgroundSize: 'cover', border: childMode ? '3px solid var(--primary)' : 'none' }}></div>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: '600', color: childMode ? 'var(--primary)' : 'var(--text)' }}>
                {childMode ? `Hey, ${firstName}!` : `Hi, ${firstName}!`}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: childMode ? '#f59e0b' : 'var(--primary)', fontWeight: '600', fontSize: '0.9rem' }}>
                <Flame size={16} fill="currentColor" />
                <span>{profile.streak_count} Day Streak</span>
              </div>
            </div>
          </div>

          {!childMode && (
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <button 
                onClick={() => navigate('/downloads')} 
                style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}
                title="Offline Status"
              >
                {offlineUpdates ? <CloudLightning size={24} color="var(--primary)" /> : <CloudOff size={24} color="var(--text)" />}
                {offlineUpdates && <span style={{ position: 'absolute', top: '0', right: '0', width: '10px', height: '10px', background: 'var(--tertiary)', borderRadius: '50%', border: '2px solid var(--bg)' }}></span>}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Mode Toggle */}
      <div className="glass-panel mb-lg" style={{ padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '24px', border: childMode ? '2px solid var(--primary)' : '1px solid var(--card-border)' }}>
        <span style={{ fontSize: '0.9rem', fontWeight: '600', color: childMode ? 'var(--primary)' : 'var(--text)' }}>Kid Mode</span>
        <div 
          onClick={() => setChildMode(!childMode)}
          style={{ 
            width: '50px', height: '28px', background: childMode ? 'var(--primary)' : 'var(--card-border)', 
            borderRadius: '14px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s'
          }}
        >
          <div style={{ 
            width: '24px', height: '24px', background: '#fff', borderRadius: '50%', 
            position: 'absolute', top: '2px', left: childMode ? '24px' : '2px', 
            transition: 'left 0.3s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' 
          }}></div>
        </div>
      </div>

      {/* Conditional Dashboard Body */}
      {childMode ? renderKidDashboard() : renderAdultDashboard()}
    </div>
  );
}
