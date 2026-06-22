import React from 'react';

const ProgressBar = ({ currentIndex, totalCards }) => {
  const progressPercent = ((currentIndex + 1) / totalCards) * 100;

  return (
    <div className="progress-bar-container">
      <div className="progress-bar">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
      </div>
      <div className="progress-text">
        {currentIndex + 1} of {totalCards}
      </div>
    </div>
  );
};

export default ProgressBar;
