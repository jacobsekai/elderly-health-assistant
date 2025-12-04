import React from 'react';

const Header = () => {
  const nhsNumber = localStorage.getItem('nhsNumber');
  
  const handleSpeakWelcome = () => {
    if ('speechSynthesis' in window) {
      const text = "Welcome to ElderCare Health Assistant. This application helps you manage your health conditions including heart disease, diabetes, arthritis, and high blood pressure.";
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <header className="nav-bar">
      <div className="logo">
        <i className="fas fa-heartbeat logo-icon"></i>
        <h1>ElderCare Health Assistant</h1>
      </div>
      
      <div className="user-info">
        <div className="user-actions">
          <button 
            onClick={handleSpeakWelcome}
            title="Read welcome message"
            aria-label="Read welcome message"
          >
            <i className="fas fa-volume-up"></i>
          </button>
          <button title="Notifications" aria-label="Notifications">
            <i className="fas fa-bell"></i>
          </button>
          {nhsNumber && (
            <span className="nhs-badge" title={`Your NHS number`}>
              NHS: {nhsNumber.substring(0, 3)}•••{nhsNumber.substring(6)}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
