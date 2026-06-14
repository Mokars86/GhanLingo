import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Gem, Users, Mountain, X } from 'lucide-react';

const REGIONS = [
  {
    id: 'greater-accra',
    name: 'Greater Accra',
    capital: 'Accra',
    color: '#3b82f6',
    emoji: '🏙️',
    population: '5.4M',
    resources: ['Finance & Banking', 'Port of Tema', 'ICT Hub', 'Manufacturing'],
    landmarks: ['Independence Square', 'Kwame Nkrumah Memorial', 'Labadi Beach', 'Makola Market'],
    language: 'Ga, Dangme, Twi',
    fact: 'Ghana\'s capital and largest city, home to the country\'s economic hub and main seaport.',
    // SVG path (simplified polygon)
    path: 'M 240,330 L 310,330 L 315,370 L 245,375 Z',
  },
  {
    id: 'ashanti',
    name: 'Ashanti',
    capital: 'Kumasi',
    color: '#f59e0b',
    emoji: '👑',
    population: '5.5M',
    resources: ['Gold Mining', 'Cocoa', 'Timber', 'Kente Weaving'],
    landmarks: ['Manhyia Palace', 'Kejetia Market', 'Lake Bosomtwe', 'Okomfo Anokye Sword'],
    language: 'Twi (Asante)',
    fact: 'The historic heartland of the Ashanti Kingdom, known for gold, kente cloth, and the Golden Stool.',
    path: 'M 90,230 L 195,230 L 200,295 L 90,295 Z',
  },
  {
    id: 'central',
    name: 'Central',
    capital: 'Cape Coast',
    color: '#10b981',
    emoji: '⚓',
    population: '2.6M',
    resources: ['Fishing', 'Tourism', 'Cocoa', 'Oil Palm'],
    landmarks: ['Cape Coast Castle', 'Elmina Castle', 'Kakum National Park', 'Brenu Beach'],
    language: 'Fante, Akan',
    fact: 'Home to the famous Cape Coast and Elmina Castles, UNESCO World Heritage Sites from the slave trade era.',
    path: 'M 90,295 L 200,295 L 195,360 L 95,358 Z',
  },
  {
    id: 'western',
    name: 'Western',
    capital: 'Sekondi-Takoradi',
    color: '#06b6d4',
    emoji: '🛢️',
    population: '2.4M',
    resources: ['Oil & Gas', 'Timber', 'Cocoa', 'Gold', 'Rubber'],
    landmarks: ['Takoradi Harbour', 'Ankasa Forest', 'Busua Beach', 'Fort Orange'],
    language: 'Nzema, Fante, Ahanta',
    fact: 'Ghana\'s oil capital following the Jubilee oil field discovery in 2007. Also a major timber and cocoa exporting region.',
    path: 'M 10,310 L 90,310 L 90,380 L 10,380 Z',
  },
  {
    id: 'western-north',
    name: 'Western North',
    capital: 'Sefwi Wiawso',
    color: '#8b5cf6',
    emoji: '🌲',
    population: '0.9M',
    resources: ['Gold', 'Cocoa', 'Timber', 'Diamonds'],
    landmarks: ['Sui Forest Reserve', 'Sefwi Wiawso', 'Bibiani Gold Mine'],
    language: 'Sefwi, Brong',
    fact: 'One of Ghana\'s newest regions (2019), rich in gold and forest resources.',
    path: 'M 10,230 L 90,230 L 90,310 L 10,310 Z',
  },
  {
    id: 'eastern',
    name: 'Eastern',
    capital: 'Koforidua',
    color: '#ec4899',
    emoji: '💎',
    population: '2.6M',
    resources: ['Gold', 'Diamond', 'Cocoa', 'Bauxite'],
    landmarks: ['Boti Falls', 'Akosombo Dam', 'Lake Volta', 'Krobo Beads'],
    language: 'Twi, Krobo, Dangme',
    fact: 'Home to the massive Akosombo Dam and part of Lake Volta, the world\'s largest artificial lake by surface area.',
    path: 'M 195,230 L 255,230 L 260,310 L 200,310 Z',
  },
  {
    id: 'volta',
    name: 'Volta',
    capital: 'Ho',
    color: '#14b8a6',
    emoji: '🌊',
    population: '1.7M',
    resources: ['Lake Volta Fishing', 'Tourism', 'Agriculture', 'Wli Falls'],
    landmarks: ['Wli Waterfalls', 'Mount Afadjato', 'Tafi Atome Monkey Sanctuary', 'Ho Market'],
    language: 'Ewe',
    fact: 'Home to Wli Waterfalls (Ghana\'s tallest) and Mount Afadjato, the country\'s highest peak.',
    path: 'M 255,230 L 315,230 L 315,330 L 258,325 Z',
  },
  {
    id: 'oti',
    name: 'Oti',
    capital: 'Dambai',
    color: '#f97316',
    emoji: '🦛',
    population: '0.7M',
    resources: ['Agriculture', 'Fishing', 'Livestock', 'Yam'],
    landmarks: ['Dambai Ferry', 'Oti River', 'Nkwanta Atakora Ranges'],
    language: 'Krachi, Ewe',
    fact: 'A new region (2019) bordering Togo, known for the Oti River and diverse ethnic communities.',
    path: 'M 235,165 L 315,165 L 315,230 L 235,230 Z',
  },
  {
    id: 'bono',
    name: 'Bono',
    capital: 'Sunyani',
    color: '#84cc16',
    emoji: '🌿',
    population: '1.3M',
    resources: ['Cocoa', 'Timber', 'Food Crops', 'Cashew'],
    landmarks: ['Sunyani', 'Tanoboase Sacred Grove', 'Bia National Park'],
    language: 'Bono (Brong)',
    fact: 'Known as the food basket of Ghana, producing significant quantities of cocoa, yam, and cashew.',
    path: 'M 10,160 L 110,160 L 110,230 L 10,230 Z',
  },
  {
    id: 'bono-east',
    name: 'Bono East',
    capital: 'Techiman',
    color: '#a3e635',
    emoji: '🥦',
    population: '1.1M',
    resources: ['Yam', 'Maize', 'Cashew', 'Tomatoes'],
    landmarks: ['Techiman Market', 'Kintampo Waterfalls', 'Prang'],
    language: 'Twi, Brong',
    fact: 'Techiman is one of Ghana\'s largest market towns; the region is a major yam-producing hub.',
    path: 'M 110,160 L 200,160 L 200,230 L 110,230 Z',
  },
  {
    id: 'ahafo',
    name: 'Ahafo',
    capital: 'Goaso',
    color: '#22c55e',
    emoji: '⛏️',
    population: '0.6M',
    resources: ['Gold', 'Cocoa', 'Timber', 'Bauxite'],
    landmarks: ['Ahafo Mine (Newmont)', 'Tano River', 'Goaso'],
    language: 'Brong, Twi',
    fact: 'One of Ghana\'s newest regions (2019), home to the Ahafo gold mine operated by Newmont.',
    path: 'M 10,230 L 90,230 L 90,310 L 10,310 Z',
  },
  {
    id: 'northern',
    name: 'Northern',
    capital: 'Tamale',
    color: '#ef4444',
    emoji: '🦌',
    population: '2.5M',
    resources: ['Livestock', 'Shea Butter', 'Yam', 'Cotton'],
    landmarks: ['Mole National Park', 'Larabanga Mosque', 'Tamale Central Market', 'Nakpayili'],
    language: 'Dagbani, Gonja',
    fact: 'Home to Mole National Park, Ghana\'s largest wildlife sanctuary with elephants, hippos, and antelopes.',
    path: 'M 80,80 L 230,80 L 230,165 L 80,165 Z',
  },
  {
    id: 'savannah',
    name: 'Savannah',
    capital: 'Damongo',
    color: '#d97706',
    emoji: '🌾',
    population: '0.7M',
    resources: ['Shea Butter', 'Cattle', 'Cotton', 'Dawadawa'],
    landmarks: ['Mole National Park (Damongo Gate)', 'Buipe', 'Bole'],
    language: 'Gonja, Vagla',
    fact: 'A new region (2019) that includes the western part of Mole National Park and the Black Volta river basin.',
    path: 'M 10,80 L 80,80 L 80,165 L 10,165 Z',
  },
  {
    id: 'north-east',
    name: 'North East',
    capital: 'Nalerigu',
    color: '#b45309',
    emoji: '🏺',
    population: '0.6M',
    resources: ['Livestock', 'Shea Butter', 'Groundnuts', 'Pottery'],
    landmarks: ['Gambaga Escarpment', 'Nalerigu Clinic', 'Nkoranza'],
    language: 'Mampruli, Kusaal',
    fact: 'A new region (2019) with a rich tradition of pottery and the spectacular Gambaga Escarpment.',
    path: 'M 200,80 L 315,80 L 315,165 L 200,165 Z',
  },
  {
    id: 'upper-east',
    name: 'Upper East',
    capital: 'Bolgatanga',
    color: '#dc2626',
    emoji: '🎨',
    population: '1.1M',
    resources: ['Cotton', 'Livestock', 'Pottery', 'Shea Butter'],
    landmarks: ['Bolgatanga Market', 'Paga Crocodile Pond', 'Navrongo Cathedral', 'Tongo Hills'],
    language: 'Frafra, Kusaal, Buli',
    fact: 'Famous for the Paga sacred crocodile pond — locals swim with crocodiles safely. Also known for colourful woven baskets.',
    path: 'M 170,10 L 315,10 L 315,80 L 170,80 Z',
  },
  {
    id: 'upper-west',
    name: 'Upper West',
    capital: 'Wa',
    color: '#7c3aed',
    emoji: '🎵',
    population: '0.9M',
    resources: ['Shea Butter', 'Cattle', 'Groundnuts', 'Sesame'],
    landmarks: ['Wechiau Hippo Sanctuary', 'Wa Naa\'s Palace', 'Black Volta River', 'Gbelle Game Reserve'],
    language: 'Dagaare, Waali',
    fact: 'Home to the Wechiau Hippo Sanctuary where you can canoe alongside wild hippos on the Black Volta River.',
    path: 'M 10,10 L 170,10 L 170,80 L 10,80 Z',
  },
];

export default function GhanaMapPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const selectedRegion = REGIONS.find(r => r.id === selected);

  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)', padding: '4px' }}>
          <ArrowLeft size={24} />
        </button>
        <div>
          <h2 className="heading-2" style={{ marginBottom: '2px' }}>Ghana Map</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Tap a region to explore its resources</p>
        </div>
      </div>

      {/* Interactive SVG Map */}
      <div className="glass-panel" style={{ padding: '16px', marginBottom: '20px', overflow: 'hidden' }}>
        <svg
          viewBox="0 0 325 385"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Map background */}
          <rect x="0" y="0" width="325" height="385" fill="var(--bg)" rx="12" />

          {/* Ocean/coast indicator */}
          <rect x="0" y="355" width="325" height="30" fill="#dbeafe" opacity="0.5" rx="4" />
          <text x="162" y="373" textAnchor="middle" fill="#3b82f6" fontSize="9" fontWeight="600">Gulf of Guinea</text>

          {REGIONS.map((region) => (
            <g key={region.id} onClick={() => setSelected(selected === region.id ? null : region.id)} style={{ cursor: 'pointer' }}>
              <path
                d={region.path}
                fill={selected === region.id ? region.color : `${region.color}50`}
                stroke={region.color}
                strokeWidth={selected === region.id ? '2.5' : '1.5'}
                style={{ transition: 'all 0.2s' }}
              />
            </g>
          ))}

          {/* Region Labels */}
          {REGIONS.map((region) => {
            // Calculate centroid from path for label placement
            const coords = region.path.replace(/[MLZ]/g, '').trim().split(/\s+/).map(Number);
            const xs = coords.filter((_, i) => i % 2 === 0);
            const ys = coords.filter((_, i) => i % 2 === 1);
            const cx = xs.reduce((a, b) => a + b, 0) / xs.length;
            const cy = ys.reduce((a, b) => a + b, 0) / ys.length;
            const isSelected = selected === region.id;
            return (
              <g key={`label-${region.id}`} onClick={() => setSelected(selected === region.id ? null : region.id)} style={{ cursor: 'pointer' }}>
                <text
                  x={cx}
                  y={cy - 4}
                  textAnchor="middle"
                  fontSize={isSelected ? "8.5" : "7"}
                  fontWeight={isSelected ? "800" : "600"}
                  fill={isSelected ? '#ffffff' : region.color}
                  style={{ pointerEvents: 'none', transition: 'all 0.2s' }}
                >
                  {region.emoji}
                </text>
                <text
                  x={cx}
                  y={cy + 8}
                  textAnchor="middle"
                  fontSize={isSelected ? "7" : "5.5"}
                  fontWeight={isSelected ? "700" : "500"}
                  fill={isSelected ? '#ffffff' : region.color}
                  style={{ pointerEvents: 'none', transition: 'all 0.2s' }}
                >
                  {region.name.replace(' ', '\n')}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      {!selected && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '20px' }}>
          {REGIONS.map(r => (
            <div
              key={r.id}
              className="hover-scale"
              onClick={() => setSelected(r.id)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', borderRadius: '12px', background: 'var(--card-bg)', border: `1px solid ${r.color}40`, cursor: 'pointer' }}
            >
              <span style={{ fontSize: '1.2rem' }}>{r.emoji}</span>
              <div>
                <div style={{ fontWeight: '600', fontSize: '0.8rem', color: 'var(--text)' }}>{r.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>{r.capital}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Panel */}
      {selectedRegion && (
        <div
          className="glass-panel"
          style={{ padding: '24px', borderLeft: `6px solid ${selectedRegion.color}`, animation: 'fadeIn 0.3s ease-out' }}
        >
          {/* Close */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '2.5rem' }}>{selectedRegion.emoji}</span>
              <div>
                <h3 style={{ fontWeight: '800', fontSize: '1.4rem', color: selectedRegion.color }}>{selectedRegion.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-light)', fontSize: '0.85rem' }}>
                  <MapPin size={14} />
                  <span>Capital: {selectedRegion.capital}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setSelected(null)}
              style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text)' }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Fact */}
          <div style={{ background: `${selectedRegion.color}15`, border: `1px solid ${selectedRegion.color}30`, borderRadius: '12px', padding: '12px', marginBottom: '16px' }}>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text)' }}>{selectedRegion.fact}</p>
          </div>

          {/* Stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
              <Users size={20} color={selectedRegion.color} style={{ marginBottom: '4px' }} />
              <div style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text)' }}>{selectedRegion.population}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Population</div>
            </div>
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
              <Mountain size={20} color={selectedRegion.color} style={{ marginBottom: '4px' }} />
              <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text)' }}>{selectedRegion.language}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Languages</div>
            </div>
          </div>

          {/* Resources */}
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <Gem size={16} color={selectedRegion.color} />
              <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text)' }}>Key Resources</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {selectedRegion.resources.map(r => (
                <span key={r} style={{ background: `${selectedRegion.color}20`, color: selectedRegion.color, padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600', border: `1px solid ${selectedRegion.color}40` }}>
                  {r}
                </span>
              ))}
            </div>
          </div>

          {/* Landmarks */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <MapPin size={16} color={selectedRegion.color} />
              <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text)' }}>Must-See Landmarks</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {selectedRegion.landmarks.map(l => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text)' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: selectedRegion.color, flexShrink: 0 }} />
                  {l}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
