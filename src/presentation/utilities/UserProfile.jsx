import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, TrendingUp, Users, Flame, Lock, Cloud, ShieldCheck, Bookmark, Settings, HardDrive, Volume2, Type, Moon, Sun, Map, MessageCircle, Scale, Camera, Loader2, LogOut } from 'lucide-react';
import { fetchDashboardData, uploadAvatar } from '../../lib/dashboardService';
import { supabase } from '../../lib/supabase';

export default function UserProfile({ childMode, setChildMode, theme, toggleTheme }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [progress, setProgress] = useState(null);
  
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  // We mock a local state for the toggle if setChildMode is not passed down directly,
  // but ideally it's passed from App.jsx. For this component we'll manage a local mock if undefined.
  const [isChild, setIsChild] = useState(childMode || false);

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      const data = await fetchDashboardData();
      setProfile(data.profile);
      setProgress(data.progress);
      setLoading(false);
    };
    loadProfile();
  }, []);

  const toggleMode = () => {
    setIsChild(!isChild);
    if(setChildMode) setChildMode(!isChild);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Create a local preview
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSaveAvatar = async () => {
    if (!selectedFile) return;

    try {
      setUploading(true);
      // Upload the file to Supabase and get the new URL back
      const newAvatarUrl = await uploadAvatar(selectedFile);
      
      // Update local state to reflect the new image
      setProfile(prev => ({ ...prev, avatar_url: newAvatarUrl }));
      setSelectedFile(null);
      setPreviewUrl(null);
    } catch (error) {
      alert('Failed to save picture. Make sure the GhanLingo bucket exists and policies are set!');
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', color: 'var(--primary)' }}>
        <Loader2 size={48} className="spin" style={{ marginBottom: '16px' }} />
        <p style={{ fontWeight: '500' }}>Loading Profile...</p>
      </div>
    );
  }

  // Dynamic Level Titles
  const getLevelTitle = (level) => {
    if (level < 3) return 'Beginner';
    if (level < 5) return 'Explorer';
    return 'Scholar';
  };

  return (
    <div style={{ paddingBottom: '80px' }}>
      
      {/* --- 1. DYNAMIC IDENTITY --- */}
      <div className="flex-between mb-lg" style={{ alignItems: 'center' }}>
        <h2 className="heading-2" style={{ marginBottom: 0 }}>Profile</h2>
        
        {/* The Global Audience Toggle */}
        <div className="glass-panel" style={{ padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '8px', borderRadius: '24px' }}>
          {isChild ? <Lock size={14} color="var(--tertiary)" /> : <ShieldCheck size={14} color="var(--primary)" />}
          <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>{isChild ? 'Child Mode' : 'Adult Mode'}</span>
          <div 
            onClick={toggleMode}
            style={{ 
              width: '40px', height: '22px', background: isChild ? 'var(--primary)' : 'var(--card-border)', 
              borderRadius: '11px', position: 'relative', cursor: 'pointer', transition: 'all 0.3s'
            }}
          >
            <div style={{ 
              width: '18px', height: '18px', background: '#fff', borderRadius: '50%', 
              position: 'absolute', top: '2px', left: isChild ? '20px' : '2px', 
              transition: 'all 0.3s', boxShadow: 'var(--shadow-sm)' 
            }}></div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '32px' }}>
        {/* Real Avatar Customization & Upload */}
        <div style={{ position: 'relative' }}>
          <div style={{ 
            width: '110px', height: '110px', borderRadius: '50%', 
            backgroundColor: 'var(--secondary)', 
            backgroundImage: `url(${previewUrl || profile.avatar_url})`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            marginBottom: '16px', border: '4px solid var(--primary)', 
            boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
            opacity: uploading ? 0.5 : 1,
            transition: 'opacity 0.3s'
          }}></div>
          
          <button 
            onClick={() => fileInputRef.current.click()}
            disabled={uploading}
            style={{ position: 'absolute', bottom: '16px', right: '0', background: 'var(--tertiary)', color: '#fff', padding: '8px', borderRadius: '50%', border: '2px solid var(--bg)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            title="Choose new picture"
          >
            <Camera size={16} />
          </button>
          
          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            style={{ display: 'none' }} 
          />
        </div>

        {selectedFile && (
          <button 
            onClick={handleSaveAvatar} 
            disabled={uploading}
            className="btn btn-primary" 
            style={{ marginBottom: '16px', padding: '8px 16px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            {uploading ? <Loader2 size={16} className="spin" /> : 'Save Picture'}
          </button>
        )}
        
        {/* Real User Name */}
        <h2 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '4px' }}>{profile.full_name}</h2>
        
        {/* Account Synchronization */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-light)', background: 'var(--card-bg)', padding: '4px 12px', borderRadius: '16px', border: '1px solid var(--card-border)', marginTop: '8px', cursor: 'pointer' }}>
          <Cloud size={14} color="var(--primary)" /> <span>Synced to Cloud</span>
        </div>
      </div>

      {/* --- 2. GAMIFICATION & RETENTION METRICS --- */}
      <div className="glass-panel mb-lg" style={{ padding: '20px' }}>
        <div className="flex-between" style={{ marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Level {progress.current_level || 1} {getLevelTitle(progress.current_level || 1)}</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>Next: Level {(progress.current_level || 1) + 1} {getLevelTitle((progress.current_level || 1) + 1)}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 138, 0, 0.1)', color: '#FF8A00', padding: '8px 16px', borderRadius: '20px', fontWeight: 'bold' }}>
            <Flame size={20} fill="currentColor" /> {profile.streak_count || 0} Days
          </div>
        </div>
        
        {/* XP Bar */}
        <div style={{ height: '10px', background: 'var(--card-border)', borderRadius: '5px', overflow: 'hidden', marginBottom: '8px' }}>
          <div style={{ width: `${(progress.total_xp % 1000) / 10}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)', borderRadius: '5px' }}></div>
        </div>
        <div className="flex-between" style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: '500' }}>
          <span>{progress.total_xp || 0} XP</span>
          <span>{((Math.floor((progress.total_xp || 0) / 1000)) + 1) * 1000} XP</span>
        </div>
      </div>

      {/* --- 3. DIGITAL ACHIEVEMENT TROPHY CASE --- */}
      <h3 style={{ marginBottom: '16px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Award size={20} color="var(--tertiary)" /> Trophy Case
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '32px' }}>
        
        <div className="glass-panel" style={{ padding: '16px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', borderTop: '3px solid var(--primary)' }}>
          <div style={{ background: 'var(--primary-light)', padding: '12px', borderRadius: '50%', marginBottom: '12px' }}>
            <MessageCircle size={24} color="var(--primary)" />
          </div>
          <span style={{ fontSize: '0.8rem', fontWeight: '600', lineHeight: '1.2' }}>Twi Beginner</span>
        </div>

        <div className="glass-panel" style={{ padding: '16px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', borderTop: '3px solid var(--secondary)' }}>
          <div style={{ background: 'rgba(255, 138, 0, 0.1)', padding: '12px', borderRadius: '50%', marginBottom: '12px' }}>
            <Map size={24} color="var(--secondary)" />
          </div>
          <span style={{ fontSize: '0.8rem', fontWeight: '600', lineHeight: '1.2' }}>Central Explorer</span>
        </div>

        <div className="glass-panel" style={{ padding: '16px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', borderTop: '3px solid var(--tertiary)' }}>
          <div style={{ background: 'rgba(235, 87, 87, 0.1)', padding: '12px', borderRadius: '50%', marginBottom: '12px' }}>
            <Scale size={24} color="var(--tertiary)" />
          </div>
          <span style={{ fontSize: '0.8rem', fontWeight: '600', lineHeight: '1.2' }}>Rights Scholar</span>
        </div>

      </div>

      {/* --- 4. LEARNING INSIGHTS & PROGRESS REPORTS --- */}
      <h3 style={{ marginBottom: '16px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <TrendingUp size={20} color="var(--primary)" /> Learning Insights
      </h3>
      <div className="glass-panel" style={{ padding: '20px', marginBottom: '16px' }}>
        
        <div style={{ marginBottom: '16px' }}>
          <div className="flex-between" style={{ marginBottom: '6px', fontSize: '0.9rem', fontWeight: '500' }}>
            <span>Language Modules</span>
            <span style={{ color: 'var(--primary)' }}>{progress.lingo_completion_percentage || 0}%</span>
          </div>
          <div style={{ height: '6px', background: 'var(--card-border)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${progress.lingo_completion_percentage || 0}%`, height: '100%', background: 'var(--primary)' }}></div>
          </div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <div className="flex-between" style={{ marginBottom: '6px', fontSize: '0.9rem', fontWeight: '500' }}>
            <span>History & Landmarks</span>
            <span style={{ color: 'var(--secondary)' }}>{progress.history_completion_percentage || 0}%</span>
          </div>
          <div style={{ height: '6px', background: 'var(--card-border)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${progress.history_completion_percentage || 0}%`, height: '100%', background: 'var(--secondary)' }}></div>
          </div>
        </div>

        <div>
          <div className="flex-between" style={{ marginBottom: '6px', fontSize: '0.9rem', fontWeight: '500' }}>
            <span>Civics Progress</span>
            <span style={{ color: 'var(--tertiary)' }}>{progress.civics_completion_percentage || 0}%</span>
          </div>
          <div style={{ height: '6px', background: 'var(--card-border)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${progress.civics_completion_percentage || 0}%`, height: '100%', background: 'var(--tertiary)' }}></div>
          </div>
        </div>
      </div>

      {/* My Saved Phrases / Bookmarks */}
      <div className="glass-panel hover-scale mb-lg" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', borderLeft: '4px solid var(--primary)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Bookmark size={24} color="var(--primary)" />
          <div>
            <h4 style={{ fontWeight: '600' }}>My Saved Notebook</h4>
            <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>0 Phrases, 0 Civic Articles</p>
          </div>
        </div>
        <div style={{ fontWeight: 'bold', color: 'var(--text-light)' }}>&rsaquo;</div>
      </div>

      {/* --- 5. STORAGE & APP UTILITIES --- */}
      <h3 style={{ marginBottom: '16px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Settings size={20} color="var(--text)" /> Utilities
      </h3>
      
      {/* Offline Data Footprint */}
      <div className="glass-panel mb-md" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'var(--card-bg)', padding: '10px', borderRadius: '10px', border: '1px solid var(--card-border)' }}>
            <HardDrive size={20} color="var(--primary)" />
          </div>
          <div>
            <h4 style={{ fontWeight: '600', fontSize: '0.95rem' }}>Offline Storage</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>0MB Used</p>
          </div>
        </div>
        <button onClick={() => navigate('/downloads')} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>Manage</button>
      </div>

      {/* Preferences */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <div className="flex-between" style={{ padding: '12px 0', borderBottom: '1px solid var(--card-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Volume2 size={20} style={{ opacity: 0.7 }} />
            <span style={{ fontWeight: '500' }}>Audio Speed</span>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 'bold' }}>Normal</span>
        </div>
        
        <div className="flex-between" style={{ padding: '12px 0', borderBottom: '1px solid var(--card-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Type size={20} style={{ opacity: 0.7 }} />
            <span style={{ fontWeight: '500' }}>Font Size</span>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 'bold' }}>Medium</span>
        </div>

        <div className="flex-between" style={{ padding: '12px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {theme === 'dark' ? <Moon size={20} style={{ opacity: 0.7 }} /> : <Sun size={20} style={{ opacity: 0.7 }} />}
            <span style={{ fontWeight: '500' }}>Dark Mode</span>
          </div>
          {/* Real Theme Toggle */}
          <div 
            onClick={toggleTheme}
            style={{ width: '40px', height: '22px', background: theme === 'dark' ? 'var(--primary)' : 'var(--card-border)', borderRadius: '11px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}
          >
            <div style={{ width: '18px', height: '18px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '2px', left: theme === 'dark' ? '20px' : '2px', transition: 'left 0.3s', boxShadow: 'var(--shadow-sm)' }}></div>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <button 
        onClick={handleLogout}
        className="btn hover-scale" 
        style={{ width: '100%', marginTop: '24px', background: 'rgba(211, 29, 51, 0.1)', color: '#D31D33', border: '1px solid #D31D33', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
      >
        <LogOut size={20} /> Sign Out
      </button>

    </div>
  );
}
