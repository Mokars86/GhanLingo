import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Book, Scale } from 'lucide-react';
import { CONSTITUTION_CHAPTERS } from '../../lib/constitutionData';

export default function CivicIndex() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filteredChapters = CONSTITUTION_CHAPTERS.filter(ch => 
    ch.title.toLowerCase().includes(search.toLowerCase()) || 
    ch.chapterNumber.toString() === search ||
    ch.plainEnglishSummary.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ paddingBottom: '80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <div style={{ background: 'var(--tertiary)', padding: '12px', borderRadius: '16px', color: '#fff' }}>
          <Scale size={32} />
        </div>
        <h2 className="heading-2" style={{ marginBottom: 0 }}>Civic Corner</h2>
      </div>

      <div style={{ position: 'relative', marginBottom: '24px' }}>
        <Search size={20} style={{ position: 'absolute', top: '14px', left: '16px', color: '#64748b' }} />
        <input 
          type="text" 
          placeholder="Search by keywords, title, or chapter number..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', padding: '14px 16px 14px 48px', borderRadius: 'var(--radius-full)', border: '1px solid var(--card-border)', background: 'var(--card-bg)', fontSize: '1rem', color: 'var(--text-color)', outline: 'none' }}
        />
      </div>

      <h3 style={{ marginBottom: '16px' }}>Chapter Directory ({CONSTITUTION_CHAPTERS.length})</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredChapters.map((ch) => (
          <div 
            key={ch.id} 
            className="glass-panel hover-scale" 
            style={{ padding: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid var(--tertiary)' }}
            onClick={() => navigate(`/civics/chapter/${ch.id}`)}
          >
            <div style={{ color: 'var(--tertiary)' }}>
              <Book size={24} />
            </div>
            <div>
              <p style={{ fontSize: '0.8rem', opacity: 0.8, fontWeight: '600', color: 'var(--tertiary)' }}>Chapter {ch.chapterNumber}</p>
              <h4 style={{ fontWeight: '600', fontSize: '1.05rem', marginBottom: '4px' }}>{ch.title}</h4>
              <p style={{ fontSize: '0.85rem', opacity: 0.8, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                {ch.plainEnglishSummary}
              </p>
            </div>
          </div>
        ))}
        
        {filteredChapters.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', opacity: 0.6 }}>
            <p>No chapters found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
