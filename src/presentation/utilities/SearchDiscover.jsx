import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Mic, X, Book, MapPin, ChevronRight, Map, PlayCircle, MessageSquareQuote, BookOpen } from 'lucide-react';
import { LINGO_MODULES } from '../../lib/lingoData';
import { PROVERBS } from '../../lib/proverbData';

const REGIONS = [
  { id: 'ashanti', name: 'Ashanti', dialect: 'Asante Twi', landmark: 'Manhyia Palace', proverb: '"Tikoro nko agyina" (One head does not go into council)' },
  { id: 'greater_accra', name: 'Greater Accra', dialect: 'Ga', landmark: 'Black Star Gate', proverb: '"Mokome etaa we" (One person does not make a family)' },
  { id: 'volta', name: 'Volta', dialect: 'Ewe', landmark: 'Wli Waterfalls', proverb: '"Tɔmedela ye gba ze" (It is the one who goes to the river who breaks the pot)' },
  { id: 'central', name: 'Central', dialect: 'Fante', landmark: 'Cape Coast Castle', proverb: '"Aboa a onni dua, Nyame na ɔpra ne ho" (The animal without a tail, God brushes it)' },
  { id: 'northern', name: 'Northern', dialect: 'Dagbani', landmark: 'Larabanga Mosque', proverb: '"Nangban yini nyɛ palli" (One voice is a broad road)' },
  { id: 'savannah', name: 'Savannah', dialect: 'Gonja', landmark: 'Mole National Park', proverb: 'Patience can boil a stone.' },
];

export default function SearchDiscover() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [synth, setSynth] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSynth(window.speechSynthesis);
      // Preload voices
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }, []);

  const speakText = (text) => {
    if (!synth) return;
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
    utterance.rate = 0.8; 
    synth.speak(utterance);
  };

  const filters = ['All', 'Words', 'Proverbs'];

  const handleRegionClick = (region) => {
    setSelectedRegion(selectedRegion?.id === region.id ? null : region);
  };

  // Flatten the modules into a single searchable array
  const allWords = LINGO_MODULES.flatMap(module => 
    module.words.map(word => ({ ...word, moduleId: module.id, moduleTitle: module.title, color: module.color }))
  );

  // Filter based on search query
  const query = searchQuery.toLowerCase();
  
  const searchWords = allWords.filter(word => 
    word.twi.toLowerCase().includes(query) || 
    word.english.toLowerCase().includes(query)
  );

  const searchProverbs = PROVERBS.filter(proverb => 
    proverb.text.toLowerCase().includes(query) || 
    proverb.meaning.toLowerCase().includes(query)
  );

  const renderResults = () => {
    if (activeFilter === 'Words' && searchWords.length === 0) return <p style={{ opacity: 0.6, textAlign: 'center', marginTop: '20px' }}>No words found.</p>;
    if (activeFilter === 'Proverbs' && searchProverbs.length === 0) return <p style={{ opacity: 0.6, textAlign: 'center', marginTop: '20px' }}>No proverbs found.</p>;
    if (activeFilter === 'All' && searchWords.length === 0 && searchProverbs.length === 0) return <p style={{ opacity: 0.6, textAlign: 'center', marginTop: '20px' }}>No results found.</p>;

    return (
      <div className="search-results">
        <h4 style={{ marginBottom: '16px', opacity: 0.8 }}>Top Matches</h4>
        
        {/* Words Results */}
        {(activeFilter === 'All' || activeFilter === 'Words') && searchWords.map((word, idx) => (
          <div key={`word-${idx}`} className="glass-panel hover-scale" style={{ padding: '16px', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', borderLeft: `4px solid ${word.color}` }} onClick={() => navigate(`/lingo/learn/${word.moduleId}`)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ background: 'var(--card-bg)', padding: '10px', borderRadius: '12px' }}>
                <BookOpen size={24} color={word.color} />
              </div>
              <div>
                <h4 style={{ fontWeight: '700', fontSize: '1.1rem' }}>{word.twi}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginTop: '2px' }}>{word.english}</p>
                <p style={{ fontSize: '0.75rem', color: word.color, marginTop: '4px', fontWeight: 'bold', textTransform: 'uppercase' }}>{word.moduleTitle}</p>
              </div>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); speakText(word.twi); }}
              style={{ background: 'var(--primary-light)', border: 'none', padding: '12px', borderRadius: '50%', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <PlayCircle size={24} />
            </button>
          </div>
        ))}

        {/* Proverbs Results */}
        {(activeFilter === 'All' || activeFilter === 'Proverbs') && searchProverbs.map((proverb, idx) => (
          <div key={`proverb-${idx}`} className="glass-panel hover-scale" style={{ padding: '16px', marginBottom: '12px', display: 'flex', alignItems: 'flex-start', gap: '16px', cursor: 'pointer', borderLeft: '4px solid var(--tertiary)' }}>
            <div style={{ background: 'var(--card-bg)', padding: '10px', borderRadius: '12px' }}>
              <MessageSquareQuote size={24} color="var(--tertiary)" />
            </div>
            <div>
              <h4 style={{ fontWeight: '700', fontSize: '1rem', fontStyle: 'italic', marginBottom: '4px' }}>"{proverb.text}"</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{proverb.meaning}</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="search-discover-container" style={{ paddingBottom: '80px', display: 'flex', flexDirection: 'column', height: '100vh' }}>
      
      {/* TOP FIXED SECTION */}
      <div style={{ position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 10, padding: '20px 0 10px', margin: '0 -20px', paddingLeft: '20px', paddingRight: '20px', borderBottom: '1px solid var(--card-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', background: 'var(--card-bg)', borderRadius: '24px', padding: '12px 16px', border: '1px solid var(--card-border)' }}>
          <Search size={20} style={{ opacity: 0.6, marginRight: '12px' }} />
          <input 
            type="text" 
            placeholder="Search for words or proverbs..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ border: 'none', background: 'transparent', color: 'inherit', width: '100%', outline: 'none', fontSize: '1rem' }}
          />
          {searchQuery ? (
            <X size={20} onClick={() => setSearchQuery('')} style={{ opacity: 0.6, marginLeft: '12px', cursor: 'pointer' }} />
          ) : (
            <Mic size={20} style={{ opacity: 0.6, marginLeft: '12px', cursor: 'pointer', color: 'var(--primary)' }} />
          )}
        </div>

        {/* Pill Filters */}
        {searchQuery && (
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', marginTop: '16px', paddingBottom: '4px', scrollbarWidth: 'none' }}>
            {filters.map(f => (
              <button 
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{ 
                  padding: '6px 16px', 
                  borderRadius: '20px', 
                  background: activeFilter === f ? 'var(--primary)' : 'var(--card-bg)', 
                  color: activeFilter === f ? '#fff' : 'var(--text)',
                  border: activeFilter === f ? 'none' : '1px solid var(--card-border)',
                  whiteSpace: 'nowrap',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                {f}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* MAIN SCROLLABLE BODY */}
      <div style={{ flex: 1, overflowY: 'auto', paddingTop: '20px' }}>
        
        {searchQuery ? (
          renderResults()
        ) : (
          /* --- PRE-SEARCH STATE --- */
          <>
            {/* Lingo Hub Directory */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Book size={20} color="var(--primary)" />
                <h3 style={{ fontWeight: '600' }}>Browse Lingo Hub</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {LINGO_MODULES.map(module => (
                  <div 
                    key={module.id} 
                    className="glass-panel hover-scale" 
                    style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderLeft: `4px solid ${module.color}` }}
                    onClick={() => navigate(`/lingo/learn/${module.id}`)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span style={{ fontWeight: '600', fontSize: '1.05rem' }}>{module.title}</span>
                      <span style={{ fontSize: '0.8rem', background: 'var(--card-bg)', padding: '4px 8px', borderRadius: '12px', color: 'var(--text-light)' }}>{module.words.length} Words</span>
                    </div>
                    <ChevronRight size={20} style={{ opacity: 0.5 }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Explore by Region */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Map size={20} color="var(--tertiary)" />
                <h3 style={{ fontWeight: '600' }}>Explore by Region</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {REGIONS.map(region => (
                  <React.Fragment key={region.id}>
                    <div 
                      onClick={() => handleRegionClick(region)}
                      className="glass-panel hover-scale" 
                      style={{ 
                        padding: '16px', 
                        cursor: 'pointer', 
                        textAlign: 'center',
                        background: selectedRegion?.id === region.id ? 'var(--primary-light)' : 'var(--card-bg)',
                        border: selectedRegion?.id === region.id ? '2px solid var(--primary)' : '1px solid var(--card-border)',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <h4 style={{ fontWeight: '600', color: selectedRegion?.id === region.id ? 'var(--primary)' : 'inherit' }}>{region.name}</h4>
                    </div>
                    {/* Expanded Content */}
                    {selectedRegion?.id === region.id && (
                      <div style={{ gridColumn: '1 / -1', background: 'var(--bg)', border: '1px solid var(--primary)', borderRadius: '12px', padding: '16px', animation: 'fadeIn 0.3s' }}>
                        <div style={{ display: 'grid', gap: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <BookOpen size={16} color="var(--primary)" />
                            <span style={{ fontSize: '0.9rem' }}><b>Dialect:</b> {region.dialect}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <MapPin size={16} color="#FF8A00" />
                            <span style={{ fontSize: '0.9rem' }}><b>Landmark:</b> {region.landmark}</span>
                          </div>
                          <div style={{ padding: '12px', background: 'var(--card-bg)', borderRadius: '8px', fontStyle: 'italic', fontSize: '0.9rem' }}>
                            {region.proverb}
                          </div>
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
