from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import json
import os
from datetime import datetime, timedelta
import random

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# In-memory storage for demo (use database in production)
users_data = {}
check_in_history = {}
symptom_reports = {}

@app.route('/')
def index():
    return jsonify({
        "message": "Elderly Health Assistant API",
        "version": "1.0.0",
        "endpoints": {
            "/api/symptoms/analyze": "POST - Analyze symptoms",
            "/api/checkin": "POST - Submit daily check-in",
            "/api/checkin/history": "GET - Get check-in history",
            "/api/records": "GET - Get health records",
            "/api/problems/report": "POST - Report a problem",
            "/api/profile": "GET - Get user profile"
        }
    })

@app.route('/api/symptoms/analyze', methods=['POST'])
def analyze_symptoms():
    """Analyze symptoms and provide guidance"""
    data = request.json
    symptoms = data.get('symptoms', '').lower()
    nhs_number = request.headers.get('X-NHS-Number')
    
    if not symptoms:
        return jsonify({"error": "No symptoms provided"}), 400
    
    # Simple symptom analysis (in production, use ML model)
    conditions_keywords = {
        "heart disease": ["chest pain", "shortness of breath", "palpitations", "fatigue", "swelling"],
        "diabetes": ["thirst", "frequent urination", "fatigue", "blurred vision", "slow healing"],
        "arthritis": ["joint pain", "stiffness", "swelling", "reduced range of motion"],
        "hypertension": ["headache", "dizziness", "nosebleeds", "shortness of breath"],
        "cancer": ["unexplained weight loss", "fatigue", "pain", "lump", "changes in bowel"]
    }
    
    detected_conditions = []
    for condition, keywords in conditions_keywords.items():
        if any(keyword in symptoms for keyword in keywords):
            detected_conditions.append(condition)
    
    # Determine urgency
    emergency_keywords = ["chest pain", "severe", "can't breathe", "fainting", "bleeding heavily"]
    is_emergency = any(keyword in symptoms for keyword in emergency_keywords)
    
    # Generate guidance based on detected conditions
    guidance = generate_guidance(detected_conditions, symptoms, is_emergency)
    
    # Store report
    if nhs_number:
        if nhs_number not in symptom_reports:
            symptom_reports[nhs_number] = []
        symptom_reports[nhs_number].append({
            "timestamp": datetime.now().isoformat(),
            "symptoms": symptoms,
            "detected_conditions": detected_conditions,
            "guidance": guidance
        })
    
    return jsonify(guidance)

def generate_guidance(conditions, symptoms, is_emergency):
    """Generate guidance based on conditions and symptoms"""
    
    if is_emergency:
        return {
            "condition": "Potential Emergency",
            "guidance": "Based on your symptoms, this may be a medical emergency. Please call 999 immediately or go to your nearest A&E department.",
            "urgency": "EMERGENCY - Seek immediate care",
            "doctorAdvice": "Stop what you're doing and call for emergency medical help. Do not drive yourself to the hospital. If you're alone, call a neighbor or family member for assistance immediately.",
            "recommended_actions": [
                "Call 999 immediately",
                "Do not eat or drink anything",
                "Sit or lie down in a comfortable position",
                "If prescribed, take emergency medication as directed"
            ]
        }
    
    if not conditions:
        return {
            "condition": "General Symptoms",
            "guidance": "Monitor your symptoms and contact your GP if they persist or worsen. Stay hydrated and get plenty of rest.",
            "urgency": "Routine - Contact GP within 7 days if symptoms persist",
            "doctorAdvice": "Keep a symptom diary noting when symptoms occur, their severity, and any triggers. This will help your doctor make an accurate diagnosis.",
            "recommended_actions": [
                "Monitor symptoms for 48 hours",
                "Take regular measurements (temperature, blood pressure if available)",
                "Stay hydrated and rest",
                "Contact NHS 111 if unsure"
            ]
        }
    
    # Generate specific guidance for detected conditions
    condition_guidance = {
        "heart disease": {
            "condition": "Possible Cardiac Symptoms",
            "guidance": "Schedule an appointment with your cardiologist or GP within 3 days. Monitor your blood pressure and heart rate. Avoid strenuous activities.",
            "urgency": "Urgent - Schedule appointment within 3 days",
            "doctorAdvice": "As your cardiology team, we recommend resting until you can be evaluated. Take your prescribed cardiac medications as directed. Monitor for worsening symptoms.",
            "recommended_actions": [
                "Check blood pressure twice daily",
                "Avoid salt and caffeine",
                "Rest and avoid exertion",
                "Contact cardiac nurse helpline if available"
            ]
        },
        "diabetes": {
            "condition": "Diabetes-related Symptoms",
            "guidance": "Check your blood glucose levels more frequently (before meals and at bedtime). Ensure you're following your meal plan and staying hydrated.",
            "urgency": "Monitor closely - Contact diabetes team within 24 hours if readings abnormal",
            "doctorAdvice": "Check for ketones if you have type 1 diabetes. Adjust insulin only as per your care plan. Watch for signs of hypoglycemia.",
            "recommended_actions": [
                "Check blood glucose 4 times daily",
                "Stay hydrated with water",
                "Follow sick day rules if applicable",
                "Contact diabetes helpline if readings consistently high"
            ]
        },
        "arthritis": {
            "condition": "Arthritis Flare-up",
            "guidance": "Apply warm compresses to affected joints, take prescribed anti-inflammatory medication, and consider gentle range-of-motion exercises.",
            "urgency": "Self-manage - Contact rheumatology if no improvement in 3 days",
            "doctorAdvice": "Use the RICE method: Rest, Ice, Compression, Elevation. Take pain medication as prescribed. Consider using assistive devices if needed.",
            "recommended_actions": [
                "Apply heat for 20 minutes, 3 times daily",
                "Gentle stretching exercises",
                "Use assistive devices if available",
                "Consider over-the-counter pain relief if approved by doctor"
            ]
        },
        "hypertension": {
            "condition": "Hypertension Symptoms",
            "guidance": "Monitor your blood pressure twice daily (morning and evening). Reduce sodium intake, avoid caffeine, and practice relaxation techniques.",
            "urgency": "Schedule appointment within 7 days",
            "doctorAdvice": "Take your blood pressure medication exactly as prescribed. Keep a log of your readings to share with your doctor. Avoid decongestants.",
            "recommended_actions": [
                "Monitor BP twice daily at same times",
                "Reduce salt intake",
                "Practice deep breathing exercises",
                "Avoid strenuous activity until BP controlled"
            ]
        },
        "cancer": {
            "condition": "Concerning Symptoms Requiring Evaluation",
            "guidance": "These symptoms should be evaluated by your GP to rule out serious conditions. Schedule an appointment within 2 weeks.",
            "urgency": "Important - Schedule GP appointment within 2 weeks",
            "doctorAdvice": "Don't ignore persistent symptoms. Early evaluation is crucial. Bring a list of all symptoms and their duration to your appointment.",
            "recommended_actions": [
                "Schedule GP appointment",
                "Note all symptoms and their timeline",
                "Continue regular cancer screenings as scheduled",
                "Maintain healthy lifestyle habits"
            ]
        }
    }
    
    # Use the first detected condition for guidance
    primary_condition = conditions[0] if conditions else "General Symptoms"
    if primary_condition in condition_guidance:
        return condition_guidance[primary_condition]
    
    return condition_guidance["heart disease"]  # Default

@app.route('/api/checkin', methods=['POST'])
def submit_checkin():
    """Submit daily health check-in"""
    data = request.json
    nhs_number = request.headers.get('X-NHS-Number')
    
    if not nhs_number:
        return jsonify({"error": "NHS number required"}), 401
    
    checkin_data = {
        "timestamp": datetime.now().isoformat(),
        "status": data.get("status", "unknown"),
        "notes": data.get("notes", ""),
        "symptoms": data.get("symptoms", []),
        "measurements": data.get("measurements", {})
    }
    
    # Store check-in
    if nhs_number not in check_in_history:
        check_in_history[nhs_number] = []
    check_in_history[nhs_number].append(checkin_data)
    
    # Keep only last 30 days of check-ins
    check_in_history[nhs_number] = check_in_history[nhs_number][-30:]
    
    return jsonify({
        "message": "Check-in submitted successfully",
        "checkin": checkin_data
    })

@app.route('/api/checkin/history', methods=['GET'])
def get_checkin_history():
    """Get check-in history for user"""
    nhs_number = request.headers.get('X-NHS-Number')
    
    if not nhs_number:
        return jsonify({"error": "NHS number required"}), 401
    
    history = check_in_history.get(nhs_number, [])
    
    return jsonify({
        "history": history,
        "total": len(history),
        "latest": history[-1] if history else None
    })

@app.route('/api/records', methods=['GET'])
def get_health_records():
    """Get health records for user"""
    nhs_number = request.headers.get('X-NHS-Number')
    
    if not nhs_number:
        return jsonify({"error": "NHS number required"}), 401
    
    # Mock health records (in production, connect to NHS API)
    mock_records = generate_mock_records(nhs_number)
    
    return jsonify({
        "records": mock_records,
        "last_updated": datetime.now().isoformat()
    })

def generate_mock_records(nhs_number):
    """Generate mock health records for demo"""
    base_date = datetime.now() - timedelta(days=180)
    
    records = [
        {
            "id": f"{nhs_number}_1",
            "type": "appointment",
            "title": "Cardiology Consultation",
            "date": (base_date + timedelta(days=10)).strftime("%Y-%m-%d"),
            "details": "Dr. Johnson - Heart health review, ECG performed. No significant changes noted.",
            "location": "St. Thomas' Hospital"
        },
        {
            "id": f"{nhs_number}_2",
            "type": "prescription",
            "title": "Metformin 500mg",
            "date": (base_date + timedelta(days=15)).strftime("%Y-%m-%d"),
            "details": "Refill approved, 90-day supply. Take one tablet twice daily with meals.",
            "status": "active"
        },
        {
            "id": f"{nhs_number}_3",
            "type": "test",
            "title": "Blood Test Results",
            "date": (base_date + timedelta(days=20)).strftime("%Y-%m-%d"),
            "details": "HbA1c: 6.8% (good control), Cholesterol: 180 mg/dL, LDL: 100 mg/dL",
            "interpretation": "Good diabetes control, cholesterol within target range"
        },
        {
            "id": f"{nhs_number}_4",
            "type": "vaccination",
            "title": "Flu Vaccination",
            "date": (base_date + timedelta(days=25)).strftime("%Y-%m-%d"),
            "details": "Seasonal flu vaccine administered. Next due: October next year.",
            "location": "Local Pharmacy"
        },
        {
            "id": f"{nhs_number}_5",
            "type": "screening",
            "title": "Bowel Cancer Screening",
            "date": (base_date + timedelta(days=60)).strftime("%Y-%m-%d"),
            "details": "FIT test completed. Results: Negative. Next screening due in 2 years.",
            "recommendation": "Continue with regular screenings as recommended"
        },
        {
            "id": f"{nhs_number}_6",
            "type": "test",
            "title": "Blood Pressure Log",
            "date": (base_date + timedelta(days=90)).strftime("%Y-%m-%d"),
            "details": "Weekly average: 132/84 mmHg. Good control with current medication.",
            "trend": "Stable"
        },
        {
            "id": f"{nhs_number}_7",
            "type": "appointment",
            "title": "Diabetes Review",
            "date": (base_date + timedelta(days=120)).strftime("%Y-%m-%d"),
            "details": "Nurse Williams - Glucose management plan updated. Foot examination normal.",
            "location": "Diabetes Centre"
        }
    ]
    
    return records

@app.route('/api/problems/report', methods=['POST'])
def report_problem():
    """Report a problem or symptom"""
    data = request.json
    nhs_number = request.headers.get('X-NHS-Number')
    
    if not nhs_number:
        return jsonify({"error": "NHS number required"}), 401
    
    problem_data = {
        "id": f"problem_{datetime.now().timestamp()}",
        "timestamp": datetime.now().isoformat(),
        "type": data.get("type", "general"),
        "description": data.get("description", ""),
        "urgency": data.get("urgency", "routine"),
        "status": "submitted",
        "assigned_to": None,
        "response": None
    }
    
    # In production, this would trigger notifications to healthcare team
    print(f"Problem reported by NHS {nhs_number}: {problem_data}")
    
    # Generate mock response based on urgency
    if problem_data["urgency"] == "emergency":
        problem_data["response"] = "Emergency team notified. Please call 999 if immediate danger."
        problem_data["assigned_to"] = "Emergency Response Team"
    elif problem_data["urgency"] == "urgent":
        problem_data["response"] = "Urgent care team will contact you within 2 hours."
        problem_data["assigned_to"] = "Urgent Care Team"
    else:
        problem_data["response"] = "Your GP will review this report and contact you within 3 working days."
        problem_data["assigned_to"] = "GP Practice"
    
    return jsonify({
        "message": "Problem reported successfully",
        "problem": problem_data,
        "next_steps": "You will be contacted according to the urgency level you selected."
    })

@app.route('/api/profile', methods=['GET'])
def get_user_profile():
    """Get user profile information"""
    nhs_number = request.headers.get('X-NHS-Number')
    
    if not nhs_number:
        return jsonify({"error": "NHS number required"}), 401
    
    # Mock profile data
    profile = {
        "nhs_number": nhs_number,
        "name": "Margaret Smith",
        "date_of_birth": "1951-06-15",
        "age": 72,
        "gender": "Female",
        "registered_gp": "Dr. A. Johnson",
        "gp_practice": "St. Thomas' Health Centre",
        "conditions": ["Type 2 Diabetes", "Hypertension", "Osteoarthritis"],
        "allergies": ["Penicillin"],
        "next_of_kin": {
            "name": "John Smith",
            "relationship": "Son",
            "phone": "07123 456789"
        },
        "preferences": {
            "language": "English",
            "contact_method": "Phone",
            "accessibility_needs": ["Large text", "High contrast"]
        }
    }
    
    return jsonify(profile)

@app.route('/api/appointments', methods=['GET'])
def get_appointments():
    """Get upcoming appointments"""
    nhs_number = request.headers.get('X-NHS-Number')
    
    if not nhs_number:
        return jsonify({"error": "NHS number required"}), 401
    
    # Mock appointments
    appointments = [
        {
            "id": "apt_001",
            "date": (datetime.now() + timedelta(days=7)).strftime("%Y-%m-%d"),
            "time": "14:30",
            "type": "Cardiology Check-up",
            "with": "Dr. Johnson",
            "location": "St. Thomas' Hospital, Room 205",
            "duration": "30 minutes",
            "notes": "Bring recent blood pressure readings"
        },
        {
            "id": "apt_002",
            "date": (datetime.now() + timedelta(days=14)).strftime("%Y-%m-%d"),
            "time": "10:00",
            "type": "Diabetes Review",
            "with": "Nurse Williams",
            "location": "Diabetes Centre, Room 12",
            "duration": "45 minutes",
            "notes": "Fasting blood test required before appointment"
        },
        {
            "id": "apt_003",
            "date": (datetime.now() + timedelta(days=30)).strftime("%Y-%m-%d"),
            "time": "11:15",
            "type": "Annual Health Review",
            "with": "Dr. Johnson",
            "location": "St. Thomas' Health Centre",
            "duration": "60 minutes",
            "notes": "Complete health questionnaire before appointment"
        }
    ]
    
    return jsonify({
        "appointments": appointments,
        "total": len(appointments)
    })

@app.route('/api/prescriptions', methods=['GET'])
def get_prescriptions():
    """Get current prescriptions"""
    nhs_number = request.headers.get('X-NHS-Number')
    
    if not nhs_number:
        return jsonify({"error": "NHS number required"}), 401
    
    # Mock prescriptions
    prescriptions = [
        {
            "id": "rx_001",
            "medication": "Metformin 500mg",
            "dosage": "One tablet twice daily with meals",
            "purpose": "Type 2 Diabetes",
            "start_date": "2022-03-15",
            "end_date": "2023-12-31",
            "refills_remaining": 2,
            "prescribing_doctor": "Dr. Johnson",
            "pharmacy": "Boots Pharmacy, 123 High Street",
            "notes": "May cause mild stomach upset, take with food"
        },
        {
            "id": "rx_002",
            "medication": "Lisinopril 10mg",
            "dosage": "One tablet daily in the morning",
            "purpose": "Hypertension",
            "start_date": "2022-05-20",
            "end_date": "2023-12-31",
            "refills_remaining": 3,
            "prescribing_doctor": "Dr. Johnson",
            "pharmacy": "Boots Pharmacy, 123 High Street",
            "notes": "Monitor blood pressure regularly"
        },
        {
            "id": "rx_003",
            "medication": "Atorvastatin 20mg",
            "dosage": "One tablet daily at bedtime",
            "purpose": "High Cholesterol",
            "start_date": "2022-08-10",
            "end_date": "2023-12-31",
            "refills_remaining": 1,
            "prescribing_doctor": "Dr. Johnson",
            "pharmacy": "Boots Pharmacy, 123 High Street",
            "notes": "Report any muscle pain or weakness"
        },
        {
            "id": "rx_004",
            "medication": "Naproxen 500mg",
            "dosage": "One tablet twice daily as needed for pain",
            "purpose": "Arthritis Pain",
            "start_date": "2023-01-15",
            "end_date": "2023-12-31",
            "refills_remaining": 1,
            "prescribing_doctor": "Dr. Johnson",
            "pharmacy": "Boots Pharmacy, 123 High Street",
            "notes": "Take with food, maximum 2 tablets daily"
        }
    ]
    
    return jsonify({
        "prescriptions": prescriptions,
        "total": len(prescriptions)
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)