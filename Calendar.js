import React, { useState, useEffect } from 'react';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [appointments, setAppointments] = useState([]);
  
  // Mock appointments data
  const mockAppointments = [
    { id: 1, title: "Cardiology Check-up", date: new Date(2024, 0, 15), time: "14:30", type: "appointment", location: "St. Thomas Hospital", doctor: "Dr. Johnson" },
    { id: 2, title: "Diabetes Review", date: new Date(2024, 0, 22), time: "10:00", type: "appointment", location: "Health Centre", doctor: "Nurse Williams" },
    { id: 3, title: "Blood Test", date: new Date(2024, 0, 10), time: "09:15", type: "test", location: "Lab", doctor: "Dr. Smith" },
    { id: 4, title: "Medication Review", date: new Date(2024, 1, 5), time: "11:45", type: "appointment", location: "GP Surgery", doctor: "Dr. Brown" },
    { id: 5, title: "Eye Screening", date: new Date(2024, 0, 28), time: "13:00", type: "screening", location: "Eye Clinic", doctor: "Dr. Patel" },
    { id: 6, title: "Physiotherapy", date: new Date(2024, 0, 18), time: "15:30", type: "therapy", location: "Physio Centre", doctor: "Therapist Jones" },
  ];

  useEffect(() => {
    setAppointments(mockAppointments);
  }, []);

  // Get days in month
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get first day of month
  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  // Navigate months
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Get appointments for a specific date
  const getAppointmentsForDate = (date) => {
    return appointments.filter(appt => 
      appt.date.getDate() === date.getDate() &&
      appt.date.getMonth() === date.getMonth() &&
      appt.date.getFullYear() === date.getFullYear()
    );
  };

  // Format date for display
  const formatDate = (date) => {
    return date.toLocaleDateString('en-GB', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Get appointment icon based on type
  const getAppointmentIcon = (type) => {
    switch(type) {
      case 'appointment': return 'fas fa-calendar-alt';
      case 'test': return 'fas fa-vial';
      case 'screening': return 'fas fa-microscope';
      case 'therapy': return 'fas fa-hands-helping';
      default: return 'fas fa-calendar-check';
    }
  };

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfMonth = getFirstDayOfMonth(year, month);
  const today = new Date();

  // Create calendar days array
  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null); // Empty days before month starts
  }
  for (let i = 1; i <= daysInMonth; i++) {
    const dayDate = new Date(year, month, i);
    days.push(dayDate);
  }

  // Get today's appointments
  const todaysAppointments = getAppointmentsForDate(new Date());

  return (
    <div className="calendar-section dashboard-section">
      <h3><i className="fas fa-calendar-alt"></i> Appointment Calendar</h3>
      
      {/* Calendar Navigation */}
      <div className="calendar-controls">
        <button className="btn-secondary" onClick={prevMonth}>
          <i className="fas fa-chevron-left"></i> Previous
        </button>
        <button className="btn-secondary" onClick={goToToday}>
          Today
        </button>
        <h4>{currentDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h4>
        <button className="btn-secondary" onClick={nextMonth}>
          Next <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="calendar-grid">
        <div className="calendar-header">Sun</div>
        <div className="calendar-header">Mon</div>
        <div className="calendar-header">Tue</div>
        <div className="calendar-header">Wed</div>
        <div className="calendar-header">Thu</div>
        <div className="calendar-header">Fri</div>
        <div className="calendar-header">Sat</div>
        
        {days.map((day, index) => {
          if (!day) {
            return <div key={`empty-${index}`} className="calendar-day empty"></div>;
          }
          
          const dayAppointments = getAppointmentsForDate(day);
          const isToday = day.getDate() === today.getDate() && 
                         day.getMonth() === today.getMonth() && 
                         day.getFullYear() === today.getFullYear();
          
          return (
            <div 
              key={day.toISOString()} 
              className={`calendar-day ${isToday ? 'today' : ''} ${dayAppointments.length > 0 ? 'has-appointments' : ''}`}
            >
              <div className="day-number">{day.getDate()}</div>
              {dayAppointments.length > 0 && (
                <div className="appointment-indicator">
                  <i className="fas fa-circle"></i>
                  <span className="appointment-count">{dayAppointments.length}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Today's Appointments */}
      <div className="todays-appointments">
        <h4><i className="fas fa-clock"></i> Today's Appointments ({formatDate(new Date())})</h4>
        {todaysAppointments.length > 0 ? (
          <div className="appointments-list">
            {todaysAppointments.map(appt => (
              <div className="appointment-card" key={appt.id}>
                <div className="appointment-icon">
                  <i className={getAppointmentIcon(appt.type)}></i>
                </div>
                <div className="appointment-details">
                  <h5>{appt.title}</h5>
                  <p><i className="fas fa-clock"></i> {appt.time}</p>
                  <p><i className="fas fa-user-md"></i> {appt.doctor}</p>
                  <p><i className="fas fa-map-marker-alt"></i> {appt.location}</p>
                </div>
                <div className="appointment-actions">
                  <button className="btn-secondary btn-small">
                    <i className="fas fa-directions"></i> Directions
                  </button>
                  <button className="btn-secondary btn-small">
                    <i className="fas fa-calendar-times"></i> Reschedule
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-appointments">
            <p>No appointments scheduled for today.</p>
            <button className="btn-primary">
              <i className="fas fa-calendar-plus"></i> Schedule New Appointment
            </button>
          </div>
        )}
      </div>

      {/* Upcoming Appointments */}
      <div className="upcoming-appointments">
        <h4><i className="fas fa-calendar-plus"></i> Upcoming Appointments</h4>
        <div className="upcoming-list">
          {appointments
            .filter(appt => appt.date > new Date())
            .sort((a, b) => a.date - b.date)
            .slice(0, 5)
            .map(appt => (
              <div className="upcoming-item" key={appt.id}>
                <div className="upcoming-date">
                  <span className="date-day">{appt.date.getDate()}</span>
                  <span className="date-month">{appt.date.toLocaleDateString('en-GB', { month: 'short' })}</span>
                </div>
                <div className="upcoming-details">
                  <strong>{appt.title}</strong>
                  <p>{appt.time} with {appt.doctor}</p>
                </div>
                <div className="upcoming-actions">
                  <button className="btn-secondary btn-small">
                    Details
                  </button>
                </div>
              </div>
            ))
          }
        </div>
        {appointments.filter(appt => appt.date > new Date()).length === 0 && (
          <p className="no-upcoming">No upcoming appointments scheduled.</p>
        )}
      </div>

      {/* Quick Actions */}
      <div className="calendar-actions">
        <button className="btn-primary">
          <i className="fas fa-calendar-plus"></i> Book New Appointment
        </button>
        <button className="btn-secondary">
          <i className="fas fa-print"></i> Print Schedule
        </button>
        <button className="btn-secondary">
          <i className="fas fa-bell"></i> Set Reminder
        </button>
      </div>
    </div>
  );
};

export default Calendar;