import React from 'react';

const Navigation = ({ onPrevious, onNext, onReset, currentIndex, totalCards }) => {
  return (
    <div className="navigation">
      <button 
        onClick={onPrevious} 
        disabled={currentIndex === 0}
        className="nav-button"
      >
        Previous
      </button>
      <button 
        onClick={onReset}
        className="nav-button reset-button"
      >
        Restart
      </button>
      <button 
        onClick={onNext} 
        disabled={currentIndex === totalCards - 1}
        className="nav-button"
      >
        Next
      </button>
    </div>
  );
};

export default Navigation;
