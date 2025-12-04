import React, { useState, useEffect } from 'react';
import SymptomChecker from '../components/SymptomChecker';
import CheckInFeature from '../components/CheckInFeature';
import HealthRecords from '../components/HealthRecords';
import ReportProblem from '../components/ReportProblem';
import Settings from '../components/Settings';
import Calendar from '../components/Calendar'; // Add this import
import './Dashboard.css';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [userData, setUserData] = useState(null);
  
  useEffect(() => {
    // Fetch user data based on NHS number
    const nhsNumber = localStorage.getItem('nhsNumber');
    if (nhsNumber) {
      // Mock user data
      const mockUserData = {
        name: "Margaret Smith",
        age: 72,
        conditions: ["Type 2 Diabetes", "Hypertension", "Arthritis"],
        nextAppointment: "2023-10-15 at 14:30 with Dr. Johnson",
        recentPrescriptions: ["Metformin 500mg", "Lisinopril 10mg", "Atorvastatin 20mg"]
      };
      setUserData(mockUserData);
    }
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2><i className="fas fa-home"></i> Health Dashboard</h2>
        <p className="welcome-message">
          Welcome back, {userData ? userData.name : 'User'}. Here's your health overview.
        </p>
      </div>

      <div className="dashboard-nav">
        <button 
          className={`nav-btn ${activeSection === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveSection('overview')}
        >
          <i className="fas fa-chart-line"></i> Overview
        </button>
        <button 
          className={`nav-btn ${activeSection === 'calendar' ? 'active' : ''}`} // Add Calendar button
          onClick={() => setActiveSection('calendar')}
        >
          <i className="fas fa-calendar-alt"></i> Calendar
        </button>
        <button 
          className={`nav-btn ${activeSection === 'symptoms' ? 'active' : ''}`}
          onClick={() => setActiveSection('symptoms')}
        >
          <i className="fas fa-stethoscope"></i> Symptom Checker
        </button>
        <button 
          className={`nav-btn ${activeSection === 'checkin' ? 'active' : ''}`}
          onClick={() => setActiveSection('checkin')}
        >
          <i className="fas fa-calendar-check"></i> Daily Check-in
        </button>
        <button 
          className={`nav-btn ${activeSection === 'records' ? 'active' : ''}`}
          onClick={() => setActiveSection('records')}
        >
          <i className="fas fa-file-medical"></i> Health Records
        </button>
        <button 
          className={`nav-btn ${activeSection === 'report' ? 'active' : ''}`}
          onClick={() => setActiveSection('report')}
        >
          <i className="fas fa-exclamation-triangle"></i> Report Problem
        </button>
        <button 
          className={`nav-btn ${activeSection === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveSection('settings')}
        >
          <i className="fas fa-cog"></i> Settings
        </button>
      </div>

      <div className="dashboard-content">
        {activeSection === 'overview' && (
          <div className="overview-section">
            <div className="overview-cards">
              <div className="overview-card">
                <h3><i className="fas fa-heartbeat"></i> Current Health Status</h3>
                <div className="status-indicators">
                  <div className="status-item good">
                    <span className="status-label">Blood Pressure</span>
                    <span className="status-value">128/82 mmHg</span>
                    <span className="status-trend"><i className="fas fa-arrow-down"></i> Improving</span>
                  </div>
                  <div className="status-item warning">
                    <span className="status-label">Blood Glucose</span>
                    <span className="status-value">142 mg/dL</span>
                    <span className="status-trend"><i className="fas fa-exclamation-circle"></i> Needs attention</span>
                  </div>
                  <div className="status-item good">
                    <span className="status-label">Medication Adherence</span>
                    <span className="status-value">94%</span>
                    <span className="status-trend"><i className="fas fa-check-circle"></i> On track</span>
                  </div>
                </div>
              </div>

              <div className="overview-card">
                <h3><i className="fas fa-calendar-alt"></i> Upcoming Appointments</h3>
                <div className="appointment-list">
                  <div className="appointment-item">
                    <div className="appointment-date">
                      <span className="date-day">15</span>
                      <span className="date-month">Jan</span>
                    </div>
                    <div className="appointment-details">
                      <h4>Cardiology Check-up</h4>
                      <p>With Dr. Johnson at 14:30</p>
                      <p className="appointment-location">St. Thomas' Hospital, Room 205</p>
                    </div>
                    <button className="btn-secondary">View Calendar</button>
                  </div>
                  <div className="appointment-item">
                    <div className="appointment-date">
                      <span className="date-day">22</span>
                      <span className="date-month">Jan</span>
                    </div>
                    <div className="appointment-details">
                      <h4>Diabetes Review</h4>
                      <p>With Nurse Williams at 10:00</p>
                      <p className="appointment-location">Local Health Centre</p>
                    </div>
                    <button className="btn-secondary">View Calendar</button>
                  </div>
                </div>
                <button 
                  className="btn-primary" 
                  style={{marginTop: '15px'}}
                  onClick={() => setActiveSection('calendar')}
                >
                  <i className="fas fa-calendar"></i> View Full Calendar
                </button>
              </div>

              <div className="overview-card">
                <h3><i className="fas fa-pills"></i> Current Prescriptions</h3>
                <div className="prescription-list">
                  {userData?.recentPrescriptions.map((prescription, index) => (
                    <div className="prescription-item" key={index}>
                      <i className="fas fa-capsules"></i>
                      <span>{prescription}</span>
                      <span className="prescription-status">Active</span>
                    </div>
                  ))}
                </div>
                <button className="btn-primary" style={{marginTop: '15px'}}>
                  <i className="fas fa-plus"></i> Request Refill
                </button>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'calendar' && <Calendar />} {/* Add Calendar section */}
        {activeSection === 'symptoms' && <SymptomChecker />}
        {activeSection === 'checkin' && <CheckInFeature />}
        {activeSection === 'records' && <HealthRecords />}
        {activeSection === 'report' && <ReportProblem />}
        {activeSection === 'settings' && <Settings />}
      </div>
    </div>
  );
};

export default Dashboard;