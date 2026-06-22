import React from 'react';

const Flashcard = ({ question, answer, isFlipped, onFlip }) => {
  return (
    <div className="flashcard-inner" onClick={onFlip}>
      <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
        <div className="flashcard-face front">
          <p className="flashcard-question">{question}</p>
        </div>
        <div className="flashcard-face back">
          <p className="flashcard-answer">{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
