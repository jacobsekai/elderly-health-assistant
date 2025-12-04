import React, { useState, useEffect } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    emailNotifications: true,
    smsNotifications: false,
    medicationReminders: true,
    appointmentReminders: true,
    checkInReminders: true,
    theme: 'light',
    fontSize: 'medium',
    language: 'en'
  });

  const [nhsNumber, setNhsNumber] = useState('');
  const [isEditingNHS, setIsEditingNHS] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load NHS number from localStorage
    const savedNhsNumber = localStorage.getItem('nhsNumber');
    if (savedNhsNumber) {
      setNhsNumber(savedNhsNumber);
    }

    // Load settings from localStorage
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const handleSaveSettings = () => {
    localStorage.setItem('userSettings', JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleNHSUpdate = () => {
    if (nhsNumber && nhsNumber.length === 10) {
      localStorage.setItem('nhsNumber', nhsNumber);
      setIsEditingNHS(false);
      alert('NHS number updated successfully');
    } else {
      alert('Please enter a valid 10-digit NHS number');
    }
  };

  const handleClearNHS = () => {
    if (window.confirm('Are you sure you want to clear your NHS number? This will log you out.')) {
      localStorage.removeItem('nhsNumber');
      window.location.reload();
    }
  };

  return (
    <div className="settings-page dashboard-section">
      <h3><i className="fas fa-cog"></i> Settings & Preferences</h3>

      <div className="settings-sections">
        {/* NHS Number Section */}
        <div className="settings-section">
          <h4><i className="fas fa-user-md"></i> NHS Number Management</h4>
          <div className="nhs-management">
            {isEditingNHS ? (
              <div className="nhs-edit">
                <input
                  type="text"
                  value={nhsNumber}
                  onChange={(e) => setNhsNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 10-digit NHS number"
                  maxLength="10"
                  className="nhs-input"
                />
                <div className="button-group">
                  <button className="btn-primary" onClick={handleNHSUpdate}>
                    Save NHS Number
                  </button>
                  <button className="btn-secondary" onClick={() => setIsEditingNHS(false)}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="nhs-display">
                <div className="nhs-info">
                  <strong>Current NHS Number:</strong>
                  <span className="nhs-number-display">
                    {nhsNumber ? `${nhsNumber.substring(0, 3)} ${nhsNumber.substring(3, 6)} ${nhsNumber.substring(6)}` : 'Not set'}
                  </span>
                </div>
                <div className="button-group">
                  <button className="btn-secondary" onClick={() => setIsEditingNHS(true)}>
                    <i className="fas fa-edit"></i> Change NHS Number
                  </button>
                  <button className="btn-secondary" onClick={handleClearNHS}>
                    <i className="fas fa-sign-out-alt"></i> Clear & Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Notification Settings */}
        <div className="settings-section">
          <h4><i className="fas fa-bell"></i> Notifications</h4>
          <div className="settings-grid">
            <div className="setting-item">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.notifications}
                  onChange={(e) => handleSettingChange('notifications', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
              <span>Enable All Notifications</span>
            </div>
            
            <div className="setting-item">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.medicationReminders}
                  onChange={(e) => handleSettingChange('medicationReminders', e.target.checked)}
                  disabled={!settings.notifications}
                />
                <span className="slider"></span>
              </label>
              <span>Medication Reminders</span>
            </div>
            
            <div className="setting-item">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.appointmentReminders}
                  onChange={(e) => handleSettingChange('appointmentReminders', e.target.checked)}
                  disabled={!settings.notifications}
                />
                <span className="slider"></span>
              </label>
              <span>Appointment Reminders</span>
            </div>
            
            <div className="setting-item">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={settings.checkInReminders}
                  onChange={(e) => handleSettingChange('checkInReminders', e.target.checked)}
                  disabled={!settings.notifications}
                />
                <span className="slider"></span>
              </label>
              <span>Daily Check-in Reminders</span>
            </div>
          </div>
        </div>

        {/* Display Settings */}
        <div className="settings-section">
          <h4><i className="fas fa-palette"></i> Display & Accessibility</h4>
          <div className="settings-grid">
            <div className="setting-item">
              <label>Theme:</label>
              <select
                value={settings.theme}
                onChange={(e) => handleSettingChange('theme', e.target.value)}
                className="select-input"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="high-contrast">High Contrast</option>
              </select>
            </div>
            
            <div className="setting-item">
              <label>Font Size:</label>
              <select
                value={settings.fontSize}
                onChange={(e) => handleSettingChange('fontSize', e.target.value)}
                className="select-input"
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
                <option value="extra-large">Extra Large</option>
              </select>
            </div>
            
            <div className="setting-item">
              <label>Language:</label>
              <select
                value={settings.language}
                onChange={(e) => handleSettingChange('language', e.target.value)}
                className="select-input"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="ur">اردو</option>
              </select>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="settings-actions">
          <button className="btn-primary btn-large" onClick={handleSaveSettings}>
            <i className="fas fa-save"></i> Save All Settings
          </button>
          {saved && (
            <span className="save-success">
              <i className="fas fa-check-circle"></i> Settings saved successfully!
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;