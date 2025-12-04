import React, { useState } from 'react';

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!symptoms.trim()) {
      alert('Please describe your symptoms');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockResponses = [
        {
          condition: "Possible Hypertension Symptoms",
          guidance: "The symptoms you described could be related to blood pressure. Please monitor your blood pressure twice daily (morning and evening) for the next week. Reduce sodium intake and schedule an appointment with your GP within the next 7 days.",
          urgency: "Schedule appointment within 7 days",
          doctorAdvice: "Based on your reported symptoms of headache and dizziness, I recommend checking your blood pressure. If readings are consistently above 140/90, please contact your healthcare provider. In the meantime, ensure you're taking your prescribed medication regularly."
        },
        {
          condition: "Diabetes-related Concern",
          guidance: "Your symptoms may indicate fluctuating blood sugar levels. Please check your glucose levels before meals and at bedtime. Ensure you're following your meal plan and staying hydrated. Contact your diabetes nurse if symptoms persist.",
          urgency: "Monitor and report back in 24 hours",
          doctorAdvice: "As your diabetes care team, we recommend checking for signs of hyperglycemia. Test your blood sugar 4 times daily until symptoms subside. If readings are consistently above 180 mg/dL, adjust your medication as directed or contact our office."
        },
        {
          condition: "Arthritis Flare-up",
          guidance: "The joint pain you're experiencing may be an arthritis flare-up. Apply warm compresses to affected areas, take your prescribed anti-inflammatory medication, and avoid strenuous activities. Consider gentle stretching exercises.",
          urgency: "Self-manage, schedule follow-up if no improvement in 3 days",
          doctorAdvice: "For arthritis management during flare-ups, I recommend the RICE method: Rest, Ice, Compression, Elevation. Take your prescribed medication as directed. If pain persists beyond 3 days or worsens, please contact the rheumatology department."
        }
      ];
      
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      setResponse(randomResponse);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="symptom-checker dashboard-section">
      <h3><i className="fas fa-stethoscope"></i> Symptom Checker & Doctor Guidance</h3>
      
      <div className="section-description">
        <p>Describe your symptoms in detail, and our system will provide guidance based on common conditions for elderly patients (heart disease, diabetes, arthritis, high blood pressure, and cancer screening).</p>
      </div>

      <div className="symptom-input">
        <label htmlFor="symptoms"><i className="fas fa-comment-medical"></i> Describe your symptoms:</label>
        <textarea 
          id="symptoms"
          placeholder="Example: I've been experiencing headaches in the morning, occasional dizziness when standing up, and increased fatigue over the past week..."
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          rows="6"
        />
        
        <div className="symptom-tips">
          <p><strong>Tips for describing symptoms:</strong></p>
          <ul>
            <li>How long have you had these symptoms?</li>
            <li>How severe are they (mild, moderate, severe)?</li>
            <li>What makes them better or worse?</li>
            <li>Any other symptoms you're experiencing?</li>
          </ul>
        </div>
        
        <button 
          className="btn-primary" 
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i> Analyzing Symptoms...
            </>
          ) : (
            <>
              <i className="fas fa-user-md"></i> Get Guidance
            </>
          )}
        </button>
      </div>

      {response && (
        <div className="guidance-response">
          <div className="response-header">
            <h4><i className="fas fa-diagnoses"></i> Condition Assessment: {response.condition}</h4>
            <div className={`urgency-level ${response.urgency.includes('emergency') ? 'urgent' : 'routine'}`}>
              <i className="fas fa-exclamation-circle"></i> {response.urgency}
            </div>
          </div>
          
          <div className="response-sections">
            <div className="response-section">
              <h5><i className="fas fa-road"></i> Recommended Guidance</h5>
              <p>{response.guidance}</p>
            </div>
            
            <div className="response-section">
              <h5><i className="fas fa-user-md"></i> Doctor's Advice</h5>
              <p>{response.doctorAdvice}</p>
            </div>
          </div>
          
          <div className="response-actions">
            <button className="btn-primary">
              <i className="fas fa-calendar-plus"></i> Schedule Appointment
            </button>
            <button className="btn-secondary">
              <i className="fas fa-print"></i> Print Guidance
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;