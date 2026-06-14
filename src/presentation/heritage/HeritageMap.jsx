import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Filter, Search, ArrowLeft } from 'lucide-react';
import { LANDMARKS } from '../../lib/landmarkData';

export default function HeritageMap() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('');

  const filteredLandmarks = LANDMARKS.filter(landmark => 
    landmark.name.toLowerCase().includes(filter.toLowerCase()) || 
    landmark.region.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingBottom: '80px' }}>
      <div className="flex-between mb-lg" style={{ justifyContent: 'flex-start', gap: '16px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: 'var(--text)' }}>
          <ArrowLeft size={24} />
        </button>
        <h2 className="heading-2" style={{ marginBottom: 0 }}>Heritage Trail</h2>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', background: 'var(--card-bg)', borderRadius: '16px', padding: '12px 16px', border: '1px solid var(--card-border)', marginBottom: '24px' }}>
        <Search size={20} style={{ opacity: 0.6, marginRight: '12px' }} />
        <input 
          type="text" 
          placeholder="Search landmarks or regions..." 
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ border: 'none', background: 'transparent', color: 'inherit', width: '100%', outline: 'none' }}
        />
      </div>

      <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <MapPin size={20} color="var(--primary)" /> 
        Explore Ghana
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
        {filteredLandmarks.map((landmark) => (
          <div 
            key={landmark.id} 
            className="glass-panel hover-scale" 
            style={{ padding: '0', cursor: 'pointer', overflow: 'hidden', display: 'flex', height: '120px' }} 
            onClick={() => navigate(`/heritage/landmark/${landmark.id}`)}
          >
            <div style={{ 
              width: '120px', 
              background: `url(${landmark.imageUrl}) center/cover`, 
              flexShrink: 0 
            }}></div>
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h4 style={{ fontWeight: '600', fontSize: '1.05rem', marginBottom: '4px' }}>{landmark.name}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '500', marginBottom: '8px' }}>{landmark.region}</p>
              <p style={{ fontSize: '0.8rem', opacity: 0.8, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                {landmark.description}
              </p>
            </div>
          </div>
        ))}

        {filteredLandmarks.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', opacity: 0.6 }}>
            <p>No landmarks found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
