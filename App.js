import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './pages/Dashboard';
import AccessibilityControls from './components/AccessibilityControls';
import Header from './components/Header';

function App() {
  const [userAuthenticated, setUserAuthenticated] = useState(false);
  const [showNHSModal, setShowNHSModal] = useState(false);

  useEffect(() => {
    // Check if user has already entered NHS number
    const nhsNumber = localStorage.getItem('nhsNumber');
    if (nhsNumber) {
      setUserAuthenticated(true);
      setShowNHSModal(false);
    } else {
      setShowNHSModal(true);
    }
  }, []);

  const handleNHSSubmit = (nhsNumber) => {
    // Clean the input - remove spaces and dashes
    const cleanNHS = nhsNumber.replace(/[\s-]/g, '');
    
    if (cleanNHS && cleanNHS.length === 10 && /^\d+$/.test(cleanNHS)) {
      localStorage.setItem('nhsNumber', cleanNHS);
      setUserAuthenticated(true);
      setShowNHSModal(false);
    } else {
      alert('Please enter a valid 10-digit NHS number (numbers only, no spaces or dashes)');
    }
  };

  return (
    <div className="App">
      <Header />
      <AccessibilityControls />
      
      {showNHSModal && (
        <div className="nhs-modal-overlay">
          <div className="nhs-modal">
            <h2><i className="fas fa-user-md"></i> NHS Number Verification</h2>
            <p>Please enter your NHS number to access your health records and personalized features.</p>
            
            <div className="nhs-input-container">
              <div className="input-group">
                <label htmlFor="nhsNumberInput">
                  <i className="fas fa-id-card"></i> NHS Number
                </label>
                <input 
                  type="text" 
                  id="nhsNumberInput"
                  placeholder="123 456 7890"
                  maxLength="12"
                  onInput={(e) => {
                    // Auto-format as user types
                    let value = e.target.value.replace(/\D/g, '');
                    if (value.length > 10) value = value.substring(0, 10);
                    if (value.length > 6) {
                      value = value.replace(/(\d{3})(\d{3})(\d{0,4})/, '$1 $2 $3');
                    } else if (value.length > 3) {
                      value = value.replace(/(\d{3})(\d{0,3})/, '$1 $2');
                    }
                    e.target.value = value.trim();
                  }}
                  defaultValue="485 777 3456"
                />
              </div>
              
              <div className="button-group">
                <button 
                  className="btn-primary"
                  onClick={() => {
                    const input = document.getElementById('nhsNumberInput');
                    handleNHSSubmit(input.value);
                  }}
                >
                  <i className="fas fa-sign-in-alt"></i> Continue
                </button>
                <button 
                  className="btn-secondary"
                  onClick={() => handleNHSSubmit('4857773456')}
                >
                  <i className="fas fa-user-check"></i> Use Demo Account
                </button>
              </div>
            </div>
            
            <div className="nhs-help-section">
              <div className="nhs-help-text">
                <i className="fas fa-info-circle"></i>
                <div>
                  <strong>Can't find your NHS number?</strong>
                  <p>Your NHS number is a 10-digit number. You can find it on any letter from the NHS, a prescription, or by logging into the NHS app.</p>
                </div>
              </div>
              
              <div className="nhs-help-text">
                <i className="fas fa-shield-alt"></i>
                <div>
                  <strong>Your data is secure</strong>
                  <p>Your NHS number is stored locally on your device and is not shared with anyone.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {userAuthenticated ? (
        <Dashboard />
      ) : (
        <div className="welcome-screen">
          <div className="welcome-content">
            <h1><i className="fas fa-heartbeat"></i> ElderCare Health Assistant</h1>
            <p className="welcome-subtitle">Your personal health companion for managing conditions like heart disease, diabetes, arthritis, high blood pressure, and cancer.</p>
            
            <div className="welcome-features">
              <div className="feature">
                <i className="fas fa-stethoscope"></i>
                <h3>Symptom Checker</h3>
                <p>Get guidance based on your symptoms</p>
              </div>
              <div className="feature">
                <i className="fas fa-pills"></i>
                <h3>Medication Management</h3>
                <p>Track prescriptions and appointments</p>
              </div>
              <div className="feature">
                <i className="fas fa-calendar-check"></i>
                <h3>Daily Check-ins</h3>
                <p>Monitor your health regularly</p>
              </div>
              <div className="feature">
                <i className="fas fa-universal-access"></i>
                <h3>Accessibility First</h3>
                <p>Designed specifically for elderly users</p>
              </div>
            </div>
            
            <div className="welcome-actions">
              <button 
                className="btn-primary btn-large"
                onClick={() => setShowNHSModal(true)}
              >
                <i className="fas fa-sign-in-alt"></i> Enter NHS Number
              </button>
              <button 
                className="btn-secondary btn-large"
                onClick={() => handleNHSSubmit('4857773456')}
              >
                <i className="fas fa-user-check"></i> Try Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;