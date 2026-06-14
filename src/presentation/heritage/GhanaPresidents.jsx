import React, { useState } from 'react';
import { ArrowLeft, Search, ChevronDown, ChevronUp, Award, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PRESIDENTS_DATA } from '../../lib/presidentData';

export default function GhanaPresidents() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleAnswer = (presidentId, option) => {
    setQuizAnswers(prev => ({
      ...prev,
      [presidentId]: option
    }));
  };

  const filteredPresidents = PRESIDENTS_DATA.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.bio.toLowerCase().includes(search.toLowerCase()) ||
    p.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ paddingBottom: '80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: 'var(--text)' }}>
          <ArrowLeft size={24} />
        </button>
        <h2 className="heading-2" style={{ marginBottom: 0 }}>Heads of State</h2>
      </div>

      <div style={{ position: 'relative', marginBottom: '24px' }}>
        <Search size={20} style={{ position: 'absolute', top: '14px', left: '16px', color: '#64748b' }} />
        <input 
          type="text" 
          placeholder="Search by name, role, or keywords..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', padding: '14px 16px 14px 48px', borderRadius: 'var(--radius-full)', border: '1px solid var(--card-border)', background: 'var(--card-bg)', fontSize: '1rem', color: 'var(--text-color)', outline: 'none' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredPresidents.map((president) => {
          const isExpanded = expandedId === president.id;
          const selectedAnswer = quizAnswers[president.id];

          return (
            <div 
              key={president.id} 
              className="glass-panel" 
              style={{ 
                padding: '20px', 
                cursor: 'pointer', 
                border: isExpanded ? '1px solid #f59e0b' : '1px solid var(--card-border)',
                transition: 'all 0.3s'
              }}
              onClick={() => toggleExpand(president.id)}
            >
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ 
                  width: '70px', height: '70px', borderRadius: '50%', flexShrink: 0,
                  backgroundColor: 'var(--card-border)', 
                  backgroundImage: `url(${president.image})`, 
                  backgroundSize: 'cover', backgroundPosition: 'top center',
                  border: '2px solid rgba(245, 158, 11, 0.4)'
                }}></div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#d97706', marginBottom: '2px' }}>{president.name}</h3>
                  <p style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text)', opacity: 0.8 }}>{president.term}</p>
                </div>
                {isExpanded ? <ChevronUp size={24} color="#f59e0b" /> : <ChevronDown size={24} color="var(--text-light)" />}
              </div>

              {isExpanded && (
                <div style={{ marginTop: '20px', cursor: 'default', borderTop: '1px solid var(--card-border)', paddingTop: '16px' }} onClick={(e) => e.stopPropagation()}>
                  <div style={{ display: 'inline-block', background: 'rgba(245, 158, 11, 0.1)', color: '#d97706', padding: '4px 12px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: '600', marginBottom: '16px' }}>
                    {president.role}
                  </div>
                  
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.6', opacity: 0.9, marginBottom: '20px' }}>
                    {president.bio}
                  </p>

                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: '600', marginBottom: '12px' }}>
                    <Star size={18} color="#f59e0b" fill="#f59e0b" /> Major Achievements
                  </h4>
                  <ul style={{ paddingLeft: '24px', marginBottom: '24px', opacity: 0.9, fontSize: '0.95rem', lineHeight: '1.5' }}>
                    {president.achievements.map((achieve, i) => (
                      <li key={i} style={{ marginBottom: '8px' }}>{achieve}</li>
                    ))}
                  </ul>

                  {/* Quiz Section */}
                  <div style={{ padding: '20px', background: 'var(--bg)', borderRadius: '12px', borderLeft: '4px solid #f59e0b' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: '#d97706' }}>
                      <Award size={20} /> <span style={{ fontWeight: '600' }}>Leader Quiz</span>
                    </div>
                    <p style={{ fontWeight: '500', marginBottom: '12px', fontSize: '0.95rem' }}>{president.quiz.question}</p>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {president.quiz.options.map((option, idx) => {
                        const isSelected = selectedAnswer === option;
                        const isCorrect = option === president.quiz.correctAnswer;
                        
                        let btnStyle = { padding: '10px 16px', textAlign: 'left', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'var(--card-bg)', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.9rem' };
                        
                        if (isSelected) {
                          if (isCorrect) {
                            btnStyle = { ...btnStyle, background: 'var(--secondary)', color: '#fff', borderColor: 'var(--secondary)' };
                          } else {
                            btnStyle = { ...btnStyle, background: 'var(--tertiary)', color: '#fff', borderColor: 'var(--tertiary)' };
                          }
                        } else if (selectedAnswer && isCorrect) {
                          btnStyle = { ...btnStyle, border: '2px solid var(--secondary)', color: 'var(--secondary)' };
                        }

                        return (
                          <button 
                            key={idx}
                            style={btnStyle}
                            onClick={() => handleAnswer(president.id, option)}
                            disabled={selectedAnswer !== undefined}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    {selectedAnswer && (
                      <div style={{ marginTop: '16px', padding: '12px', borderRadius: '8px', background: selectedAnswer === president.quiz.correctAnswer ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: selectedAnswer === president.quiz.correctAnswer ? 'var(--secondary)' : 'var(--tertiary)', fontWeight: '600', textAlign: 'center', fontSize: '0.9rem' }}>
                        {selectedAnswer === president.quiz.correctAnswer ? 'Correct! Well done.' : 'Incorrect. Read the achievements and try again!'}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredPresidents.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', opacity: 0.6 }}>
            <p>No leaders found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
