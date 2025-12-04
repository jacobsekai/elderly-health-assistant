import React, { createContext, useState, useEffect } from 'react';

export const AccessibilityContext = createContext();

export const AccessibilityProvider = ({ children }) => {
  const [fontSize, setFontSize] = useState('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [colorBlindMode, setColorBlindMode] = useState(null);
  const [language, setLanguage] = useState('en');
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    // Load settings from localStorage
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
    // Save settings to localStorage
    localStorage.setItem('fontSize', fontSize);
    localStorage.setItem('highContrast', JSON.stringify(highContrast));
    localStorage.setItem('colorBlindMode', colorBlindMode || '');
    localStorage.setItem('language', language);
    
    // Apply font size class to body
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
  }, [fontSize, highContrast, colorBlindMode]);

  const toggleHighContrast = () => {
    setHighContrast(!highContrast);
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop any ongoing speech
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9; // Slightly slower for elderly users
      utterance.pitch = 1;
      utterance.volume = 1;
      
      // Try to get a pleasant voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.name.includes('Google') || voice.name.includes('Samantha') || voice.lang === 'en-GB'
      );
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech is not supported in your browser. Please try Chrome, Edge, or Safari.');
    }
  };

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const value = {
    fontSize,
    setFontSize,
    highContrast,
    toggleHighContrast,
    colorBlindMode,
    setColorBlindMode,
    language,
    setLanguage,
    speakText,
    stopSpeech,
    isSpeaking
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};