import React, { useState } from 'react';
import { ArrowLeft, Coffee, Flame, Heart, Search, Utensils, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GHANA_FOODS = [
  {
    category: "Staples & Swallows",
    color: "#f59e0b",
    items: [
      { name: "Fufu", desc: "A smooth, dough-like staple made by pounding boiled cassava and plantain. Traditionally eaten by hand with rich soups.", icon: "🍲" },
      { name: "Banku", desc: "A fermented mixture of corn and cassava dough, cooked into a slightly sour ball. Perfect with grilled fish and pepper.", icon: "🐟" },
      { name: "Kenkey", desc: "Fermented white corn dough wrapped tightly in corn husks and boiled. A coastal favorite served with fried fish and shito.", icon: "🌽" },
      { name: "Waakye", desc: "A hearty dish of rice and black-eyed peas cooked with dried sorghum leaves for a distinct reddish-brown color.", icon: "🍛" },
      { name: "Omo Tuo", desc: "Soft, mashed rice served in small balls, typically enjoyed with peanut or palm nut soup on Sundays.", icon: "🍚" },
      { name: "Tuo Zaafi", desc: "A soft, smooth Northern Ghanaian staple made from maize flour, traditionally eaten with Ayoyo (jute leaf) soup and meat stew.", icon: "🥣" }
    ]
  },
  {
    category: "Soups & Stews",
    color: "#ef4444",
    items: [
      { name: "Jollof Rice", desc: "A celebrated one-pot rice dish cooked in a vibrant tomato, onion, and spice base. The pride of West Africa!", icon: "🔥" },
      { name: "Nkatie Nkwan (Peanut Soup)", desc: "A rich, savory soup made from ground peanuts and a tomato base, often containing goat, chicken, or fish.", icon: "🥜" },
      { name: "Red Red", desc: "A beloved dish of black-eyed peas cooked in rich red palm oil, typically served with sweet fried ripe plantains.", icon: "🍅" },
      { name: "Light Soup", desc: "A spicy, thin, and peppery tomato-based soup that pairs beautifully with fufu or rice.", icon: "🥣" }
    ]
  },
  {
    category: "Snacks & Street Food",
    color: "#8b5cf6",
    items: [
      { name: "Kelewele", desc: "Spicy, fried diced ripe plantains heavily seasoned with ginger, cloves, and chili. A beloved night-time snack.", icon: "🌶️" },
      { name: "Shito", desc: "A dark, spicy, and umami-rich Ghanaian pepper sauce made from oil, ginger, and dried fish. Eaten with everything!", icon: "🏺" }
    ]
  }
];

export default function GhanaFoods() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div style={{ paddingBottom: '80px', display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Header */}
      <div style={{ position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 10, padding: '20px 0 10px', margin: '0 -20px', paddingLeft: '20px', paddingRight: '20px', borderBottom: '1px solid var(--card-border)', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <ArrowLeft size={20} color="var(--text)" />
        </button>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '700' }}>Ghanaian Cuisine</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Explore the flavors of Ghana</p>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingTop: '20px' }}>
        
        {/* Search Bar */}
        <div style={{ display: 'flex', alignItems: 'center', background: 'var(--card-bg)', borderRadius: '24px', padding: '12px 16px', border: '1px solid var(--card-border)', marginBottom: '24px' }}>
          <Search size={20} style={{ opacity: 0.6, marginRight: '12px' }} />
          <input 
            type="text" 
            placeholder="Search for Jollof, Fufu, Kelewele..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ border: 'none', background: 'transparent', color: 'inherit', width: '100%', outline: 'none', fontSize: '1rem' }}
          />
        </div>

        {/* Feature Banner */}
        {!searchTerm && (
          <div className="glass-panel" style={{ background: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)', color: '#fff', padding: '24px', borderRadius: '24px', marginBottom: '32px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Award size={20} />
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>Cuisine Capital</span>
              </div>
              <h3 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '8px' }}>The Jollof Wars</h3>
              <p style={{ fontSize: '0.95rem', opacity: 0.9, lineHeight: '1.5' }}>Ghanaian cuisine is famous worldwide for its rich flavors, spice, and hearty staples. Explore the dishes that make Ghana delicious!</p>
            </div>
            <Utensils size={120} color="#fff" style={{ position: 'absolute', right: '-20px', bottom: '-20px', opacity: 0.1, transform: 'rotate(-15deg)' }} />
          </div>
        )}

        {/* Food Categories */}
        {GHANA_FOODS.map((category, catIdx) => {
          // Filter items
          const filteredItems = category.items.filter(item => 
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
            item.desc.toLowerCase().includes(searchTerm.toLowerCase())
          );

          if (filteredItems.length === 0) return null;

          return (
            <div key={catIdx} style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ padding: '8px', borderRadius: '12px', background: `${category.color}20` }}>
                  <Flame size={20} color={category.color} />
                </div>
                <h3 style={{ fontWeight: '700', fontSize: '1.2rem', color: 'var(--text)' }}>{category.category}</h3>
              </div>

              <div style={{ display: 'grid', gap: '16px' }}>
                {filteredItems.map((item, itemIdx) => (
                  <div key={itemIdx} className="glass-panel hover-scale" style={{ padding: '20px', display: 'flex', gap: '16px', borderLeft: `4px solid ${category.color}` }}>
                    <div style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', background: 'var(--bg)', borderRadius: '16px' }}>
                      {item.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="flex-between" style={{ marginBottom: '4px' }}>
                        <h4 style={{ fontWeight: '700', fontSize: '1.1rem' }}>{item.name}</h4>
                        <Heart size={18} color="var(--card-border)" style={{ cursor: 'pointer' }} />
                      </div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', lineHeight: '1.5' }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Empty State */}
        {searchTerm && GHANA_FOODS.every(cat => cat.items.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.desc.toLowerCase().includes(searchTerm.toLowerCase())).length === 0) && (
          <div style={{ textAlign: 'center', padding: '40px 20px', opacity: 0.6 }}>
            <Utensils size={48} style={{ margin: '0 auto 16px' }} />
            <p>No foods found matching "{searchTerm}"</p>
          </div>
        )}

      </div>
    </div>
  );
}
