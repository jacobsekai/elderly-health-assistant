import React, { useState, useEffect } from 'react';

const AccessibilityControls = () => {
  const [expanded, setExpanded] = useState(false);
  const [fontSize, setFontSize] = useState('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [colorBlindMode, setColorBlindMode] = useState(null);
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    // Load saved settings
    const savedFontSize = localStorage.getItem('fontSize');
    const savedHighContrast = localStorage.getItem('highContrast');
    const savedColorBlindMode = localStorage.getItem('colorBlindMode');
    const savedLanguage = localStorage.getItem('language');
    
    if (savedFontSize) setFontSize(savedFontSize);
    if (savedHighContrast) setHighContrast(JSON.parse(savedHighContrast));
    if (savedColorBlindMode) setColorBlindMode(savedColorBlindMode);
    if (savedLanguage) setLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    // Apply accessibility settings
    applyAccessibilitySettings();
  }, [fontSize, highContrast, colorBlindMode]);

  const applyAccessibilitySettings = () => {
    // Apply font size
    document.body.classList.remove('accessible-large-text', 'accessible-extra-large-text');
    if (fontSize === 'large') {
      document.body.classList.add('accessible-large-text');
    } else if (fontSize === 'extra-large') {
      document.body.classList.add('accessible-extra-large-text');
    }

    // Apply high contrast
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }

    // Apply color blindness mode
    document.body.classList.remove('protanopia', 'deuteranopia', 'tritanopia');
    if (colorBlindMode) {
      document.body.classList.add(colorBlindMode);
    }
  };

  const togglePanel = () => {
    setExpanded(!expanded);
  };

  const handleSpeakPage = () => {
    const mainContent = document.querySelector('.dashboard') || document.querySelector('.welcome-content');
    if (mainContent && 'speechSynthesis' in window) {
      const text = mainContent.innerText;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.volume = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleFontSizeChange = (size) => {
    setFontSize(size);
    localStorage.setItem('fontSize', size);
  };

  const handleHighContrastToggle = () => {
    const newValue = !highContrast;
    setHighContrast(newValue);
    localStorage.setItem('highContrast', JSON.stringify(newValue));
  };

  const handleColorBlindMode = (mode) => {
    const newMode = colorBlindMode === mode ? null : mode;
    setColorBlindMode(newMode);
    localStorage.setItem('colorBlindMode', newMode || '');
  };

  return (
    <div className={`accessibility-controls ${expanded ? 'expanded' : ''}`}>
      <button className="accessibility-toggle" onClick={togglePanel} aria-label="Accessibility controls">
        <i className="fas fa-universal-access"></i>
        {expanded && <span style={{marginLeft: '10px'}}>Accessibility</span>}
      </button>
      
      <div className="accessibility-panel">
        <div className="control-group">
          <h4><i className="fas fa-text-height"></i> Text Size</h4>
          <div className="control-buttons">
            <button 
              className={`control-btn ${fontSize === 'normal' ? 'active' : ''}`}
              onClick={() => handleFontSizeChange('normal')}
            >
              Normal
            </button>
            <button 
              className={`control-btn ${fontSize === 'large' ? 'active' : ''}`}
              onClick={() => handleFontSizeChange('large')}
            >
              Large
            </button>
            <button 
              className={`control-btn ${fontSize === 'extra-large' ? 'active' : ''}`}
              onClick={() => handleFontSizeChange('extra-large')}
            >
              Extra Large
            </button>
          </div>
        </div>

        <div className="control-group">
          <h4><i className="fas fa-eye"></i> Display</h4>
          <div className="control-buttons">
            <button 
              className={`control-btn ${highContrast ? 'active' : ''}`}
              onClick={handleHighContrastToggle}
            >
              High Contrast
            </button>
            <button 
              className={`control-btn ${colorBlindMode === 'protanopia' ? 'active' : ''}`}
              onClick={() => handleColorBlindMode('protanopia')}
            >
              Protanopia
            </button>
            <button 
              className={`control-btn ${colorBlindMode === 'deuteranopia' ? 'active' : ''}`}
              onClick={() => handleColorBlindMode('deuteranopia')}
            >
              Deuteranopia
            </button>
            <button 
              className={`control-btn ${colorBlindMode === 'tritanopia' ? 'active' : ''}`}
              onClick={() => handleColorBlindMode('tritanopia')}
            >
              Tritanopia
            </button>
          </div>
        </div>

        <div className="control-group">
          <h4><i className="fas fa-language"></i> Language</h4>
          <div className="control-buttons">
            <button 
              className={`control-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => setLanguage('en')}
            >
              English
            </button>
            <button 
              className={`control-btn ${language === 'es' ? 'active' : ''}`}
              onClick={() => setLanguage('es')}
            >
              Español
            </button>
            <button 
              className={`control-btn ${language === 'fr' ? 'active' : ''}`}
              onClick={() => setLanguage('fr')}
            >
              Français
            </button>
            <button 
              className={`control-btn ${language === 'ur' ? 'active' : ''}`}
              onClick={() => setLanguage('ur')}
            >
              اردو
            </button>
          </div>
        </div>

        <div className="control-group">
          <h4><i className="fas fa-volume-up"></i> Text-to-Speech</h4>
          <div className="tts-control">
            <button className="tts-btn" onClick={handleSpeakPage} aria-label="Read page aloud">
              <i className="fas fa-play"></i>
            </button>
            <button className="tts-btn" onClick={() => window.speechSynthesis.cancel()} aria-label="Stop reading">
              <i className="fas fa-stop"></i>
            </button>
            <span>Read page aloud</span>
          </div>
        </div>
      </div>

      {/* SVG filters for color blindness simulation */}
      <svg style={{position: 'absolute', width: 0, height: 0}}>
        <defs>
          <filter id="protanopia">
            <feColorMatrix type="matrix" values="0.567,0.433,0,0,0 0.558,0.442,0,0,0 0,0.242,0.758,0,0 0,0,0,1,0"/>
          </filter>
          <filter id="deuteranopia">
            <feColorMatrix type="matrix" values="0.625,0.375,0,0,0 0.7,0.3,0,0,0 0,0.3,0.7,0,0 0,0,0,1,0"/>
          </filter>
          <filter id="tritanopia">
            <feColorMatrix type="matrix" values="0.95,0.05,0,0,0 0,0.433,0.567,0,0 0,0.475,0.525,0,0 0,0,0,1,0"/>
          </filter>
        </defs>
      </svg>
    </div>
  );
};

export default AccessibilityControls;