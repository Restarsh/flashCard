import React, { useState } from 'react';
import { flashcards } from './data.js';
import Flashcard from './components/Flashcard.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import Navigation from './components/Navigation.jsx';
import './index.css';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const totalCards = flashcards.length;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev + 1) % totalCards);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev - 1 + totalCards) % totalCards);
  };

  const handleReset = () => {
    setIsFlipped(false);
    setCurrentIndex(0);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>JavaScript Flash Cards</h1>
      </header>
      <main className="app-main">
        <ProgressBar currentIndex={currentIndex} totalCards={totalCards} />
        <Flashcard 
          question={flashcards[currentIndex].question}
          answer={flashcards[currentIndex].answer}
          isFlipped={isFlipped}
          onFlip={handleFlip}
        />
        <Navigation 
          onPrevious={handlePrevious}
          onNext={handleNext}
          onReset={handleReset}
          currentIndex={currentIndex}
          totalCards={totalCards}
        />
      </main>
    </div>
  );
}

export default App;
