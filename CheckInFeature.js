import React, { useState, useEffect } from 'react';

const CheckInFeature = () => {
  const [frequency, setFrequency] = useState('daily');
  const [checkIns, setCheckIns] = useState([]);
  const [todayCheckIn, setTodayCheckIn] = useState(null);

  useEffect(() => {
    // Load check-in history from localStorage
    const savedCheckIns = JSON.parse(localStorage.getItem('checkInHistory')) || [];
    setCheckIns(savedCheckIns);
    
    // Check if today's check-in is already done
    const today = new Date().toDateString();
    const todayCheck = savedCheckIns.find(check => check.date === today);
    setTodayCheckIn(todayCheck);
  }, []);

  const handleCheckIn = (status) => {
    const today = new Date();
    const checkInData = {
      date: today.toDateString(),
      time: today.toLocaleTimeString(),
      status: status,
      notes: '',
      symptoms: []
    };

    const updatedCheckIns = [checkInData, ...checkIns];
    setCheckIns(updatedCheckIns);
    setTodayCheckIn(checkInData);
    localStorage.setItem('checkInHistory', JSON.stringify(updatedCheckIns));
  };

  const getFrequencyText = () => {
    switch(frequency) {
      case 'daily': return 'Once per day';
      case 'twice-daily': return 'Twice per day (morning/evening)';
      case 'weekly': return 'Once per week';
      case 'monthly': return 'Once per month';
      default: return 'Once per day';
    }
  };

  return (
    <div className="check-in-feature dashboard-section">
      <h3><i className="fas fa-calendar-check"></i> Daily Health Check-in</h3>
      
      <div className="check-in-frequency">
        <p><strong>Check-in Frequency:</strong> {getFrequencyText()}</p>
        <div className="frequency-buttons">
          <button 
            className={`control-btn ${frequency === 'daily' ? 'active' : ''}`}
            onClick={() => setFrequency('daily')}
          >
            Daily
          </button>
          <button 
            className={`control-btn ${frequency === 'twice-daily' ? 'active' : ''}`}
            onClick={() => setFrequency('twice-daily')}
          >
            Twice Daily
          </button>
          <button 
            className={`control-btn ${frequency === 'weekly' ? 'active' : ''}`}
            onClick={() => setFrequency('weekly')}
          >
            Weekly
          </button>
          <button 
            className={`control-btn ${frequency === 'monthly' ? 'active' : ''}`}
            onClick={() => setFrequency('monthly')}
          >
            Monthly
          </button>
        </div>
      </div>

      <div className="today-checkin">
        <h4>Today's Check-in</h4>
        {todayCheckIn ? (
          <div className="checkin-completed">
            <div className="status-completed" style={{display: 'inline-block', marginBottom: '15px'}}>
              <i className="fas fa-check-circle"></i> Completed at {todayCheckIn.time}
            </div>
            <p>Great job! You've completed your health check-in for today.</p>
            <button className="btn-secondary" onClick={() => setTodayCheckIn(null)}>
              Update Check-in
            </button>
          </div>
        ) : (
          <div className="checkin-pending">
            <p>Please complete your health check-in for today:</p>
            <div className="checkin-options">
              <button 
                className="btn-primary"
                onClick={() => handleCheckIn('good')}
              >
                <i className="fas fa-smile"></i> Feeling Good
              </button>
              <button 
                className="btn-secondary"
                onClick={() => handleCheckIn('fair')}
              >
                <i className="fas fa-meh"></i> Feeling Fair
              </button>
              <button 
                className="btn-secondary"
                style={{backgroundColor: '#ff9500', color: 'white'}}
                onClick={() => handleCheckIn('poor')}
              >
                <i className="fas fa-frown"></i> Feeling Poor
              </button>
              <button 
                className="btn-secondary"
                style={{backgroundColor: '#ff3b30', color: 'white'}}
                onClick={() => handleCheckIn('emergency')}
              >
                <i className="fas fa-exclamation-triangle"></i> Need Help
              </button>
            </div>
            <p className="checkin-note">
              <i className="fas fa-info-circle"></i> Your check-in status will be shared with your healthcare team if you report feeling poor or need help.
            </p>
          </div>
        )}
      </div>

      <div className="check-in-history">
        <h4>Recent Check-ins</h4>
        {checkIns.length > 0 ? (
          <div className="history-list">
            {checkIns.slice(0, 7).map((checkIn, index) => (
              <div className="check-in-item" key={index}>
                <div className="check-in-date">
                  <strong>{checkIn.date}</strong>
                  <span>{checkIn.time}</span>
                </div>
                <div className={`check-in-status ${checkIn.status === 'good' ? 'status-good' : checkIn.status === 'fair' ? 'status-fair' : checkIn.status === 'poor' ? 'status-poor' : 'status-emergency'}`}>
                  {checkIn.status === 'good' && 'Feeling Good'}
                  {checkIn.status === 'fair' && 'Feeling Fair'}
                  {checkIn.status === 'poor' && 'Feeling Poor'}
                  {checkIn.status === 'emergency' && 'Needed Help'}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No check-in history yet. Complete your first check-in today!</p>
        )}
      </div>
    </div>
  );
};

export default CheckInFeature;