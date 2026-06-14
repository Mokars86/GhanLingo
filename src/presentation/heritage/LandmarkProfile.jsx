import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MessageSquare, MapPin, AlertCircle } from 'lucide-react';
import { LANDMARKS } from '../../lib/landmarkData';

export default function LandmarkProfile() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [landmark, setLandmark] = useState(null);

  useEffect(() => {
    // Find the specific landmark from our local data
    const found = LANDMARKS.find(l => l.id === id);
    setLandmark(found);
  }, [id]);

  if (!landmark) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <AlertCircle size={48} color="var(--tertiary)" style={{ margin: '0 auto 16px' }} />
        <h3>Landmark Not Found</h3>
        <button onClick={() => navigate(-1)} className="btn btn-primary" style={{ marginTop: '16px' }}>Go Back</button>
      </div>
    );
  }

  return (
    <div style={{ margin: '-20px', paddingBottom: '80px' }}>
      <div style={{ height: '300px', background: `url(${landmark.imageUrl}) center/cover`, position: 'relative' }}>
        <button 
          onClick={() => navigate(-1)} 
          style={{ position: 'absolute', top: '20px', left: '20px', background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff', padding: '8px', borderRadius: '50%', cursor: 'pointer' }}
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      <div style={{ padding: '24px', background: 'var(--bg)', borderRadius: '24px 24px 0 0', marginTop: '-24px', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginBottom: '8px', fontWeight: '600' }}>
          <MapPin size={18} /> <span>{landmark.region}</span>
        </div>
        <h2 className="heading-1" style={{ marginBottom: '16px', fontSize: '2rem' }}>{landmark.name}</h2>
        
        <p style={{ lineHeight: '1.8', opacity: 0.9, marginBottom: '32px', fontSize: '1.05rem' }}>
          {landmark.description}
        </p>

        <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Local Context</h3>
        <div 
          className="glass-panel hover-scale" 
          style={{ 
            padding: '20px', 
            background: 'linear-gradient(135deg, var(--secondary) 0%, #10b981 100%)', 
            color: '#fff', 
            cursor: 'pointer', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px' 
          }} 
          onClick={() => navigate('/lingo/learn')}
        >
          <div style={{ background: 'rgba(255,255,255,0.2)', padding: '12px', borderRadius: '50%' }}>
            <MessageSquare size={24} />
          </div>
          <div>
            <h4 style={{ fontWeight: '600', fontSize: '1.1rem' }}>Learn {landmark.languageContext} phrases</h4>
            <p style={{ opacity: 0.9, fontSize: '0.9rem' }}>Mini-lesson for this specific region</p>
          </div>
        </div>
      </div>
    </div>
  );
}
