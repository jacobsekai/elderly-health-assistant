import React, { useState, useEffect } from 'react';

const HealthRecords = () => {
  const [records, setRecords] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Mock health records
    const mockRecords = [
      { id: 1, type: 'appointment', title: 'Cardiology Consultation', date: '2023-10-01', details: 'Dr. Johnson - Heart health review, ECG performed' },
      { id: 2, type: 'prescription', title: 'Metformin 500mg', date: '2023-09-28', details: 'Refill approved, 90-day supply' },
      { id: 3, type: 'test', title: 'Blood Test Results', date: '2023-09-25', details: 'HbA1c: 6.8%, Cholesterol: 180 mg/dL' },
      { id: 4, type: 'vaccination', title: 'Flu Vaccination', date: '2023-09-20', details: 'Seasonal flu vaccine administered' },
      { id: 5, type: 'appointment', title: 'Diabetes Review', date: '2023-09-15', details: 'Nurse Williams - Glucose management plan updated' },
      { id: 6, type: 'test', title: 'Blood Pressure Log', date: '2023-09-10', details: 'Weekly average: 132/84 mmHg' },
      { id: 7, type: 'prescription', title: 'Lisinopril 10mg', date: '2023-09-05', details: 'Dosage adjusted based on BP readings' },
      { id: 8, type: 'screening', title: 'Cancer Screening', date: '2023-08-28', details: 'Colonoscopy scheduled for November 15' },
    ];
    
    setRecords(mockRecords);
  }, []);

  const filteredRecords = filter === 'all' 
    ? records 
    : records.filter(record => record.type === filter);

  const getIcon = (type) => {
    switch(type) {
      case 'appointment': return 'fas fa-calendar-alt';
      case 'prescription': return 'fas fa-prescription-bottle-alt';
      case 'test': return 'fas fa-vial';
      case 'vaccination': return 'fas fa-syringe';
      case 'screening': return 'fas fa-microscope';
      default: return 'fas fa-file-medical';
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-GB', options);
  };

  return (
    <div className="health-records dashboard-section">
      <h3><i className="fas fa-file-medical"></i> Health Records & History</h3>
      
      <div className="records-filters">
        <div className="filter-buttons">
          <button 
            className={`control-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Records
          </button>
          <button 
            className={`control-btn ${filter === 'appointment' ? 'active' : ''}`}
            onClick={() => setFilter('appointment')}
          >
            <i className="fas fa-calendar-alt"></i> Appointments
          </button>
          <button 
            className={`control-btn ${filter === 'prescription' ? 'active' : ''}`}
            onClick={() => setFilter('prescription')}
          >
            <i className="fas fa-prescription-bottle-alt"></i> Prescriptions
          </button>
          <button 
            className={`control-btn ${filter === 'test' ? 'active' : ''}`}
            onClick={() => setFilter('test')}
          >
            <i className="fas fa-vial"></i> Test Results
          </button>
          <button 
            className={`control-btn ${filter === 'screening' ? 'active' : ''}`}
            onClick={() => setFilter('screening')}
          >
            <i className="fas fa-microscope"></i> Screenings
          </button>
        </div>
      </div>

      <div className="records-list">
        {filteredRecords.length > 0 ? (
          filteredRecords.map(record => (
            <div className="record-item" key={record.id}>
              <div className="record-type">
                <i className={getIcon(record.type)}></i>
                <div className="record-info">
                  <h4>{record.title}</h4>
                  <p>{record.details}</p>
                </div>
              </div>
              <div className="record-date">
                {formatDate(record.date)}
              </div>
              <button className="btn-secondary">
                View Details
              </button>
            </div>
          ))
        ) : (
          <p className="no-records">No records found for the selected filter.</p>
        )}
      </div>

      <div className="records-actions">
        <button className="btn-primary">
          <i className="fas fa-download"></i> Download All Records (PDF)
        </button>
        <button className="btn-secondary">
          <i className="fas fa-share-alt"></i> Share with Healthcare Provider
        </button>
        <button className="btn-secondary">
          <i className="fas fa-print"></i> Print Summary
        </button>
      </div>

      <div className="upcoming-screenings">
        <h4><i className="fas fa-bell"></i> Upcoming Screenings Recommended</h4>
        <div className="screening-list">
          <div className="screening-item">
            <i className="fas fa-heart"></i>
            <div>
              <strong>Cardiac Stress Test</strong>
              <p>Due within 6 months for heart disease monitoring</p>
            </div>
            <button className="btn-secondary">Schedule</button>
          </div>
          <div className="screening-item">
            <i className="fas fa-dna"></i>
            <div>
              <strong>Colon Cancer Screening</strong>
              <p>Recommended annually for patients over 60</p>
            </div>
            <button className="btn-secondary">Schedule</button>
          </div>
          <div className="screening-item">
            <i className="fas fa-eye"></i>
            <div>
              <strong>Diabetic Eye Exam</strong>
              <p>Due within 3 months for diabetes management</p>
            </div>
            <button className="btn-secondary">Schedule</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthRecords;