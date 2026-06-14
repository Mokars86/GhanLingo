import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, BookOpen, Map, Scale, Download, UserCircle } from 'lucide-react';

// Placeholders for screens
import Welcome from './presentation/onboarding/Welcome';
import Login from './presentation/onboarding/Login';
import SignUp from './presentation/onboarding/SignUp';
import ProfileSetup from './presentation/onboarding/ProfileSetup';
import Dashboard from './presentation/dashboard/Dashboard';
import LingoHub from './presentation/lingo/LingoHub';
import Flashcards from './presentation/lingo/Flashcards';
import HeritageMap from './presentation/heritage/HeritageMap';
import LandmarkProfile from './presentation/heritage/LandmarkProfile';
import GhanaHistory from './presentation/heritage/GhanaHistory';
import GhanaPresidents from './presentation/heritage/GhanaPresidents';
import AdinkraSymbols from './presentation/heritage/AdinkraSymbols';
import GhanaFoods from './presentation/heritage/GhanaFoods';
import GhanaMapPage from './presentation/heritage/GhanaMapPage';
import CivicIndex from './presentation/civics/CivicIndex';
import CivicChapter from './presentation/civics/CivicChapter';
import DownloadsManager from './presentation/utilities/DownloadsManager';
import UserProfile from './presentation/utilities/UserProfile';
import SearchDiscover from './presentation/utilities/SearchDiscover';

function App() {
  const [childMode, setChildMode] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const location = useLocation();
  const navigate = useNavigate();

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.setAttribute('data-theme', next);
  };

  // Apply theme to <html> on mount and on change
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Hide bottom nav on onboarding screens
  const showBottomNav = !['/', '/setup', '/login', '/signup'].includes(location.pathname);

  return (
    <div className="app-container" data-mode={childMode ? 'child' : 'adult'} data-theme={theme}>
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/setup" element={<ProfileSetup setChildMode={setChildMode} />} />
          
          <Route path="/dashboard" element={<Dashboard childMode={childMode} setChildMode={setChildMode} />} />
          <Route path="/search" element={<SearchDiscover />} />
          
          <Route path="/lingo" element={<LingoHub />} />
          <Route path="/lingo/learn/:id" element={<Flashcards />} />
          
          <Route path="/heritage" element={<HeritageMap />} />
          <Route path="/heritage/foods" element={<GhanaFoods />} />
          <Route path="/heritage/landmark/:id" element={<LandmarkProfile />} />
          <Route path="/heritage/history" element={<GhanaHistory />} />
          <Route path="/heritage/presidents" element={<GhanaPresidents />} />
          <Route path="/heritage/adinkra" element={<AdinkraSymbols />} />
          <Route path="/heritage/map" element={<GhanaMapPage />} />
          
          <Route path="/civics" element={<CivicIndex />} />
          <Route path="/civics/chapter/:id" element={<CivicChapter />} />
          
          <Route path="/downloads" element={<DownloadsManager />} />
          <Route path="/profile" element={<UserProfile childMode={childMode} setChildMode={setChildMode} theme={theme} toggleTheme={toggleTheme} />} />
        </Routes>
      </div>

      {showBottomNav && (
        <nav className="bottom-nav">
          <button className={`nav-item ${location.pathname.startsWith('/dashboard') ? 'active' : ''}`} onClick={() => navigate('/dashboard')} style={{background:'none', border:'none', cursor:'pointer'}}>
            <Home size={24} />
            <span>Home</span>
          </button>
          <button className={`nav-item ${location.pathname.startsWith('/search') ? 'active' : ''}`} onClick={() => navigate('/search')} style={{background:'none', border:'none', cursor:'pointer'}}>
            <Search size={24} />
            <span>Search</span>
          </button>
          <button className={`nav-item ${location.pathname.startsWith('/downloads') ? 'active' : ''}`} onClick={() => navigate('/downloads')} style={{background:'none', border:'none', cursor:'pointer'}}>
            <Download size={24} />
            <span>Offline</span>
          </button>
          <button className={`nav-item ${location.pathname.startsWith('/profile') ? 'active' : ''}`} onClick={() => navigate('/profile')} style={{background:'none', border:'none', cursor:'pointer'}}>
            <UserCircle size={24} />
            <span>Profile</span>
          </button>
        </nav>
      )}
    </div>
  );
}

export default App;
