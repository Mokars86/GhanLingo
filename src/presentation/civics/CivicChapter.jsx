import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Award, AlertCircle } from 'lucide-react';
import { CONSTITUTION_CHAPTERS } from '../../lib/constitutionData';

export default function CivicChapter() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [chapter, setChapter] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  useEffect(() => {
    const found = CONSTITUTION_CHAPTERS.find(ch => ch.id === id);
    setChapter(found);
    setSelectedAnswer(null); // Reset quiz on new chapter
  }, [id]);

  if (!chapter) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <AlertCircle size={48} color="var(--tertiary)" style={{ margin: '0 auto 16px' }} />
        <h3>Chapter Not Found</h3>
        <button onClick={() => navigate(-1)} className="btn btn-primary" style={{ marginTop: '16px' }}>Go Back</button>
      </div>
    );
  }

  const handleAnswer = (option) => {
    setSelectedAnswer(option);
  };

  return (
    <div style={{ paddingBottom: '80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-color)', padding: '8px' }}>
          <ArrowLeft size={24} />
        </button>
        <div>
          <p style={{ fontSize: '0.85rem', color: 'var(--tertiary)', fontWeight: '600' }}>Chapter {chapter.chapterNumber}</p>
          <h2 className="heading-2" style={{ marginBottom: 0 }}>{chapter.title}</h2>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--secondary)' }}>
          <CheckCircle size={20} /> <span style={{ fontWeight: '600' }}>Plain-English Summary</span>
        </div>
        <p style={{ lineHeight: '1.7', opacity: 0.9, marginBottom: '24px', fontSize: '1.05rem' }}>
          {chapter.plainEnglishSummary}
        </p>

        <div style={{ padding: '16px', background: 'rgba(0,0,0,0.05)', borderRadius: '12px', borderLeft: '4px solid var(--tertiary)' }}>
          <p style={{ fontSize: '0.9rem', fontStyle: 'italic', opacity: 0.8 }}>
            "{chapter.exactText}"
          </p>
          <p style={{ fontSize: '0.8rem', marginTop: '12px', fontWeight: '600', color: 'var(--tertiary)' }}>— Exact Constitutional Clause</p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '24px', background: 'linear-gradient(135deg, var(--bg-color), rgba(255,184,0,0.1))' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <Award size={28} color="var(--primary)" />
          <h3 style={{ fontSize: '1.2rem' }}>Civic Quiz</h3>
        </div>
        <p style={{ marginBottom: '16px', fontWeight: '500' }}>{chapter.quiz.question}</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {chapter.quiz.options.map((option, idx) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === chapter.quiz.correctAnswer;
            
            let btnStyle = { justifyContent: 'flex-start' };
            if (isSelected) {
              if (isCorrect) {
                btnStyle = { ...btnStyle, background: 'var(--secondary)', color: '#fff', borderColor: 'var(--secondary)' };
              } else {
                btnStyle = { ...btnStyle, background: 'var(--tertiary)', color: '#fff', borderColor: 'var(--tertiary)' };
              }
            } else if (selectedAnswer && isCorrect) {
              // Highlight correct answer if they got it wrong
              btnStyle = { ...btnStyle, border: '2px solid var(--secondary)', color: 'var(--secondary)' };
            }

            return (
              <button 
                key={idx}
                className="btn btn-secondary" 
                style={btnStyle}
                onClick={() => handleAnswer(option)}
                disabled={selectedAnswer !== null}
              >
                {option}
              </button>
            );
          })}
        </div>
        
        {selectedAnswer && (
          <div style={{ marginTop: '16px', padding: '12px', borderRadius: '8px', background: selectedAnswer === chapter.quiz.correctAnswer ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: selectedAnswer === chapter.quiz.correctAnswer ? 'var(--secondary)' : 'var(--tertiary)', fontWeight: '600', textAlign: 'center' }}>
            {selectedAnswer === chapter.quiz.correctAnswer ? 'Correct! Well done.' : 'Incorrect. Try again on another chapter!'}
          </div>
        )}
      </div>
    </div>
  );
}
