import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { HISTORY_ERAS } from '../../lib/historyData';

export default function GhanaHistory() {
  const navigate = useNavigate();
  const [expandedEra, setExpandedEra] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});

  const toggleEra = (id) => {
    if (expandedEra === id) {
      setExpandedEra(null);
    } else {
      setExpandedEra(id);
    }
  };

  const handleAnswer = (eraId, option) => {
    setQuizAnswers(prev => ({
      ...prev,
      [eraId]: option
    }));
  };

  return (
    <div style={{ paddingBottom: '80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: 'var(--text)' }}>
          <ArrowLeft size={24} />
        </button>
        <h2 className="heading-2" style={{ marginBottom: 0 }}>History of Ghana</h2>
      </div>

      <div style={{ position: 'relative', paddingLeft: '16px' }}>
        {/* Vertical Timeline Line */}
        <div style={{ position: 'absolute', top: '24px', bottom: '24px', left: '23px', width: '2px', background: 'var(--card-border)', zIndex: 0 }}></div>

        {HISTORY_ERAS.map((era, index) => {
          const isExpanded = expandedEra === era.id;
          const selectedAnswer = quizAnswers[era.id];

          return (
            <div key={era.id} style={{ position: 'relative', zIndex: 1, marginBottom: '24px' }}>
              {/* Timeline Node */}
              <div style={{ position: 'absolute', left: '-1px', top: '24px', width: '16px', height: '16px', borderRadius: '50%', background: isExpanded ? 'var(--primary)' : 'var(--card-bg)', border: '4px solid var(--bg)', boxShadow: '0 0 0 2px var(--card-border)' }}></div>
              
              <div 
                className="glass-panel" 
                style={{ marginLeft: '24px', padding: '20px', cursor: 'pointer', border: isExpanded ? '1px solid var(--primary)' : '1px solid var(--card-border)', transition: 'all 0.3s' }}
                onClick={() => toggleEra(era.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>{era.period}</span>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginTop: '4px' }}>{era.title}</h3>
                  </div>
                  {isExpanded ? <ChevronUp size={24} color="var(--primary)" /> : <ChevronDown size={24} color="var(--text-light)" />}
                </div>

                {isExpanded && (
                  <div style={{ marginTop: '20px', cursor: 'default' }} onClick={(e) => e.stopPropagation()}>
                    <div style={{ 
                      width: '100%', height: '180px', borderRadius: '12px', marginBottom: '16px',
                      background: `url(${era.imageUrl}) center/cover`
                    }}></div>
                    
                    <p style={{ fontSize: '0.95rem', lineHeight: '1.6', opacity: 0.9, marginBottom: '24px' }}>
                      {era.description}
                    </p>

                    <div style={{ padding: '20px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '12px', borderLeft: '4px solid var(--secondary)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'var(--secondary)' }}>
                        <Award size={20} /> <span style={{ fontWeight: '600' }}>Era Quiz</span>
                      </div>
                      <p style={{ fontWeight: '500', marginBottom: '12px', fontSize: '0.95rem' }}>{era.quiz.question}</p>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {era.quiz.options.map((option, idx) => {
                          const isSelected = selectedAnswer === option;
                          const isCorrect = option === era.quiz.correctAnswer;
                          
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
                              onClick={() => handleAnswer(era.id, option)}
                              disabled={selectedAnswer !== undefined}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>

                      {selectedAnswer && (
                        <div style={{ marginTop: '16px', padding: '12px', borderRadius: '8px', background: selectedAnswer === era.quiz.correctAnswer ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: selectedAnswer === era.quiz.correctAnswer ? 'var(--secondary)' : 'var(--tertiary)', fontWeight: '600', textAlign: 'center', fontSize: '0.9rem' }}>
                          {selectedAnswer === era.quiz.correctAnswer ? 'Correct! Well done.' : 'Incorrect. Read the description and try again later!'}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
