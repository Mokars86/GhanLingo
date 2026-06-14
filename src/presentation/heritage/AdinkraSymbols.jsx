import React, { useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ADINKRA_SYMBOLS } from '../../lib/adinkraData';

export default function AdinkraSymbols() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedSymbol, setSelectedSymbol] = useState(null);

  const filteredSymbols = ADINKRA_SYMBOLS.filter(sym => 
    sym.name.toLowerCase().includes(search.toLowerCase()) || 
    sym.literalMeaning.toLowerCase().includes(search.toLowerCase()) ||
    sym.symbolicMeaning.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ paddingBottom: '80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: 'var(--text)' }}>
          <ArrowLeft size={24} />
        </button>
        <h2 className="heading-2" style={{ marginBottom: 0 }}>Adinkra Symbols</h2>
      </div>

      <div style={{ position: 'relative', marginBottom: '24px' }}>
        <Search size={20} style={{ position: 'absolute', top: '14px', left: '16px', color: '#64748b' }} />
        <input 
          type="text" 
          placeholder="Search by name or meaning..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', padding: '14px 16px 14px 48px', borderRadius: 'var(--radius-full)', border: '1px solid var(--card-border)', background: 'var(--card-bg)', fontSize: '1rem', color: 'var(--text-color)', outline: 'none' }}
        />
      </div>

      {selectedSymbol && (
        <div 
          className="glass-panel" 
          style={{ padding: '24px', marginBottom: '24px', border: '2px solid var(--primary)', textAlign: 'center', position: 'relative' }}
        >
          <button 
            onClick={() => setSelectedSymbol(null)}
            style={{ position: 'absolute', top: '12px', right: '12px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            ×
          </button>
          <img src={selectedSymbol.imageUrl} alt={selectedSymbol.name} style={{ width: '100px', height: '100px', objectFit: 'contain', marginBottom: '16px', filter: 'brightness(0) saturate(100%) invert(48%) sepia(85%) saturate(2462%) hue-rotate(345deg) brightness(97%) contrast(92%)' }} />
          <h3 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '4px' }}>{selectedSymbol.name}</h3>
          <p style={{ fontWeight: 'bold', marginBottom: '16px', opacity: 0.8 }}>"{selectedSymbol.literalMeaning}"</p>
          <p style={{ lineHeight: '1.6', fontSize: '1rem' }}>{selectedSymbol.symbolicMeaning}</p>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '16px' }}>
        {filteredSymbols.map((symbol) => (
          <div 
            key={symbol.id} 
            className="glass-panel hover-scale" 
            style={{ 
              padding: '20px 16px', 
              cursor: 'pointer', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              textAlign: 'center',
              border: selectedSymbol?.id === symbol.id ? '2px solid var(--primary)' : '1px solid var(--card-border)'
            }}
            onClick={() => {
              setSelectedSymbol(symbol);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img src={symbol.imageUrl} alt={symbol.name} style={{ width: '60px', height: '60px', objectFit: 'contain', marginBottom: '12px', opacity: 0.8 }} />
            <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '4px' }}>{symbol.name}</h4>
          </div>
        ))}
        
        {filteredSymbols.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', opacity: 0.6 }}>
            <p>No symbols found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
