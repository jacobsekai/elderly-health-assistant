import React, { useState } from 'react';

const ReportProblem = () => {
  const [problemType, setProblemType] = useState('symptom');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState('routine');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!description.trim()) {
      alert('Please describe the problem or symptoms');
      return;
    }

    // Save to localStorage
    const report = {
      type: problemType,
      description,
      urgency,
      timestamp: new Date().toISOString(),
      nhsNumber: localStorage.getItem('nhsNumber')
    };

    const existingReports = JSON.parse(localStorage.getItem('problemReports') || '[]');
    existingReports.unshift(report);
    localStorage.setItem('problemReports', JSON.stringify(existingReports));
    
    setSubmitted(true);
    setDescription('');
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  const problemTypes = [
    { id: 'symptom', label: 'New Symptom', icon: 'fas fa-head-side-cough' },
    { id: 'medication', label: 'Medication Issue', icon: 'fas fa-pills' },
    { id: 'appointment', label: 'Appointment Change', icon: 'fas fa-calendar-times' },
    { id: 'side-effect', label: 'Side Effect', icon: 'fas fa-exclamation-triangle' },
    { id: 'general', label: 'General Concern', icon: 'fas fa-question-circle' },
  ];

  const urgencyLevels = [
    { id: 'routine', label: 'Routine - within 7 days', color: '#34c759' },
    { id: 'urgent', label: 'Urgent - within 48 hours', color: '#ff9500' },
    { id: 'emergency', label: 'Emergency - contact now', color: '#ff3b30' },
  ];

  return (
    <div className="report-problem dashboard-section">
      <h3><i className="fas fa-exclamation-triangle"></i> Report a Problem or Symptom</h3>
      
      {submitted ? (
        <div className="submission-success">
          <div className="success-message">
            <i className="fas fa-check-circle" style={{color: '#34c759', fontSize: '3rem'}}></i>
            <h4>Problem Reported Successfully!</h4>
            <p>Your healthcare team has been notified. They will contact you according to the urgency level you selected.</p>
            <button 
              className="btn-secondary"
              onClick={() => setSubmitted(false)}
            >
              Report Another Issue
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="problem-type-selector">
            <p><strong>What type of problem would you like to report?</strong></p>
            <div className="type-buttons">
              {problemTypes.map(type => (
                <button
                  key={type.id}
                  className={`type-btn ${problemType === type.id ? 'active' : ''}`}
                  onClick={() => setProblemType(type.id)}
                >
                  <i className={type.icon}></i>
                  <span>{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="urgency-selector">
            <p><strong>How urgent is this?</strong></p>
            <div className="urgency-buttons">
              {urgencyLevels.map(level => (
                <button
                  key={level.id}
                  className={`urgency-btn ${urgency === level.id ? 'active' : ''}`}
                  onClick={() => setUrgency(level.id)}
                  style={{borderLeftColor: level.color}}
                >
                  <span className="urgency-dot" style={{backgroundColor: level.color}}></span>
                  <span>{level.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="problem-description">
            <label htmlFor="problemDescription">
              <i className="fas fa-edit"></i> Please describe the problem in detail:
            </label>
            <textarea
              id="problemDescription"
              placeholder="For symptoms: describe what you're feeling, when it started, how severe it is, and what makes it better or worse. For medication issues: include the medication name, dosage, and what problem you're experiencing."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="8"
            />
          </div>

          <div className="report-actions">
            <button className="btn-primary" onClick={handleSubmit}>
              <i className="fas fa-paper-plane"></i> Submit Report
            </button>
            <button className="btn-secondary" onClick={() => window.open('tel:999')}>
              <i className="fas fa-phone-alt"></i> Call Emergency Services (999)
            </button>
            <button className="btn-secondary" onClick={() => window.open('https://111.nhs.uk/')}>
              <i className="fas fa-comment-medical"></i> NHS 111 Online
            </button>
          </div>

          <div className="emergency-info">
            <div className="emergency-warning">
              <i className="fas fa-exclamation-circle"></i>
              <div>
                <strong>Emergency Warning Signs</strong>
                <p>If you experience chest pain, difficulty breathing, sudden confusion, or severe bleeding, call 999 immediately or go to your nearest A&E.</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ReportProblem;