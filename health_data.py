"""
Health data management service for Elderly Health Assistant
"""

import json
from datetime import datetime, timedelta
from typing import Dict, List, Optional
import random

class HealthDataManager:
    def __init__(self):
        self.users = {}
        self.health_records = {}
        self.appointments = {}
        self.prescriptions = {}
    
    def get_user_profile(self, nhs_number: str) -> Optional[Dict]:
        """Get user profile by NHS number"""
        # Mock data - in production, fetch from database
        mock_profiles = {
            "1234567890": {
                "nhs_number": "1234567890",
                "name": "Margaret Smith",
                "date_of_birth": "1951-06-15",
                "age": 72,
                "gender": "Female",
                "address": "123 Elder Street, London SE1 1AA",
                "phone": "020 7123 4567",
                "email": "margaret.smith@example.com",
                "registered_gp": "Dr. A. Johnson",
                "gp_practice": "St. Thomas' Health Centre",
                "conditions": ["Type 2 Diabetes", "Hypertension", "Osteoarthritis"],
                "allergies": ["Penicillin"],
                "next_of_kin": {
                    "name": "John Smith",
                    "relationship": "Son",
                    "phone": "07123 456789",
                    "email": "john.smith@example.com"
                },
                "preferences": {
                    "language": "English",
                    "contact_method": "Phone",
                    "accessibility_needs": ["Large text", "High contrast"],
                    "reminder_frequency": "Daily"
                }
            },
            "0987654321": {
                "nhs_number": "0987654321",
                "name": "Robert Johnson",
                "date_of_birth": "1948-03-22",
                "age": 75,
                "gender": "Male",
                "address": "456 Senior Road, London NW1 2BB",
                "phone": "020 7654 3210",
                "email": "robert.johnson@example.com",
                "registered_gp": "Dr. S. Williams",
                "gp_practice": "North London Medical Centre",
                "conditions": ["Heart Disease", "High Blood Pressure", "COPD"],
                "allergies": ["Aspirin", "Ibuprofen"],
                "next_of_kin": {
                    "name": "Sarah Johnson",
                    "relationship": "Daughter",
                    "phone": "07456 789012",
                    "email": "sarah.j@example.com"
                },
                "preferences": {
                    "language": "English",
                    "contact_method": "Email",
                    "accessibility_needs": ["Text to speech"],
                    "reminder_frequency": "Twice daily"
                }
            }
        }
        
        return mock_profiles.get(nhs_number)
    
    def generate_health_summary(self, nhs_number: str) -> Dict:
        """Generate health summary for dashboard"""
        profile = self.get_user_profile(nhs_number)
        if not profile:
            return {}
        
        # Generate mock health metrics based on conditions
        conditions = profile.get("conditions", [])
        
        metrics = {}
        
        if any(cond.lower() in ["diabetes", "type 2 diabetes"] for cond in conditions):
            metrics["blood_glucose"] = {
                "value": random.randint(110, 180),
                "unit": "mg/dL",
                "status": "High" if random.random() > 0.5 else "Normal",
                "trend": random.choice(["stable", "improving", "worsening"]),
                "last_checked": (datetime.now() - timedelta(days=1)).isoformat()
            }
        
        if any(cond.lower() in ["hypertension", "high blood pressure", "heart disease"] for cond in conditions):
            metrics["blood_pressure"] = {
                "systolic": random.randint(125, 155),
                "diastolic": random.randint(75, 95),
                "status": "Elevated" if random.random() > 0.3 else "Normal",
                "trend": random.choice(["stable", "improving", "worsening"]),
                "last_checked": datetime.now().isoformat()
            }
        
        if any(cond.lower() in ["heart disease", "cholesterol"] for cond in conditions):
            metrics["cholesterol"] = {
                "total": random.randint(180, 240),
                "unit": "mg/dL",
                "status": "Borderline" if random.random() > 0.4 else "Normal",
                "last_checked": (datetime.now() - timedelta(days=30)).isoformat()
            }
        
        # Generate activity level
        metrics["activity_level"] = {
            "steps_today": random.randint(1500, 5000),
            "goal": 4000,
            "status": "Active" if random.random() > 0.5 else "Moderate",
            "last_updated": datetime.now().isoformat()
        }
        
        # Generate medication adherence
        metrics["medication_adherence"] = {
            "percentage": random.randint(85, 98),
            "missed_doses": random.randint(0, 3),
            "status": "Good" if random.random() > 0.3 else "Needs Improvement",
            "last_week_average": random.randint(88, 95)
        }
        
        return {
            "profile": profile,
            "metrics": metrics,
            "last_updated": datetime.now().isoformat(),
            "overall_status": self.calculate_overall_status(metrics)
        }
    
    def calculate_overall_status(self, metrics: Dict) -> str:
        """Calculate overall health status from metrics"""
        if not metrics:
            return "Unknown"
        
        # Simple heuristic for demo
        warning_signs = 0
        
        if "blood_glucose" in metrics:
            if metrics["blood_glucose"]["value"] > 160:
                warning_signs += 1
        
        if "blood_pressure" in metrics:
            if metrics["blood_pressure"]["systolic"] > 140 or metrics["blood_pressure"]["diastolic"] > 90:
                warning_signs += 1
        
        if "medication_adherence" in metrics:
            if metrics["medication_adherence"]["percentage"] < 90:
                warning_signs += 1
        
        if warning_signs == 0:
            return "Good"
        elif warning_signs == 1:
            return "Fair"
        elif warning_signs == 2:
            return "Needs Attention"
        else:
            return "Poor"
    
    def get_upcoming_screenings(self, nhs_number: str) -> List[Dict]:
        """Get recommended screenings based on age and conditions"""
        profile = self.get_user_profile(nhs_number)
        if not profile:
            return []
        
        age = profile.get("age", 65)
        conditions = [c.lower() for c in profile.get("conditions", [])]
        
        screenings = []
        
        # Age-based screenings
        if age >= 60:
            screenings.append({
                "type": "Bowel Cancer Screening",
                "frequency": "Every 2 years",
                "last_done": (datetime.now() - timedelta(days=400)).isoformat() if random.random() > 0.5 else None,
                "next_due": (datetime.now() + timedelta(days=30)).isoformat(),
                "importance": "High",
                "description": "FIT test for early detection of bowel cancer"
            })
        
        if age >= 65:
            screenings.append({
                "type": "Abdominal Aortic Aneurysm Screening",
                "frequency": "Once for men aged 65+",
                "last_done": None,
                "next_due": datetime.now().isoformat(),
                "importance": "High",
                "description": "Ultrasound scan to check for enlarged aorta"
            })
        
        # Condition-based screenings
        if any("diabetes" in cond for cond in conditions):
            screenings.append({
                "type": "Diabetic Eye Screening",
                "frequency": "Annual",
                "last_done": (datetime.now() - timedelta(days=200)).isoformat() if random.random() > 0.7 else None,
                "next_due": (datetime.now() + timedelta(days=90)).isoformat(),
                "importance": "High",
                "description": "Digital retinal photography to check for diabetic retinopathy"
            })
        
        if any("heart" in cond.lower() for cond in conditions):
            screenings.append({
                "type": "Cardiac Stress Test",
                "frequency": "As recommended by cardiologist",
                "last_done": (datetime.now() - timedelta(days=500)).isoformat() if random.random() > 0.6 else None,
                "next_due": (datetime.now() + timedelta(days=180)).isoformat(),
                "importance": "Medium",
                "description": "Exercise test to evaluate heart function"
            })
        
        # General screenings for elderly
        screenings.append({
            "type": "Bone Density Scan",
            "frequency": "Every 2-5 years",
            "last_done": (datetime.now() - timedelta(days=800)).isoformat() if random.random() > 0.5 else None,
            "next_due": (datetime.now() + timedelta(days=120)).isoformat(),
            "importance": "Medium",
            "description": "DEXA scan to check for osteoporosis risk"
        })
        
        screenings.append({
            "type": "Annual Health Check",
            "frequency": "Annual",
            "last_done": (datetime.now() - timedelta(days=300)).isoformat() if random.random() > 0.3 else None,
            "next_due": (datetime.now() + timedelta(days=65)).isoformat(),
            "importance": "High",
            "description": "Comprehensive health review with GP"
        })
        
        return screenings
    
    def log_health_measurement(self, nhs_number: str, measurement_type: str, 
                              value: float, unit: str, notes: str = "") -> Dict:
        """Log a health measurement"""
        measurement = {
            "id": f"measure_{datetime.now().timestamp()}",
            "type": measurement_type,
            "value": value,
            "unit": unit,
            "timestamp": datetime.now().isoformat(),
            "notes": notes,
            "source": "user_input"
        }
        
        # Store measurement (in production, save to database)
        if nhs_number not in self.health_records:
            self.health_records[nhs_number] = {"measurements": []}
        
        self.health_records[nhs_number]["measurements"].append(measurement)
        
        # Keep only last 100 measurements
        self.health_records[nhs_number]["measurements"] = \
            self.health_records[nhs_number]["measurements"][-100:]
        
        return measurement

# Example usage
if __name__ == "__main__":
    manager = HealthDataManager()
    
    # Test with mock NHS number
    nhs_number = "1234567890"
    
    profile = manager.get_user_profile(nhs_number)
    print("User Profile:", json.dumps(profile, indent=2))
    
    summary = manager.generate_health_summary(nhs_number)
    print("\nHealth Summary:", json.dumps(summary, indent=2))
    
    screenings = manager.get_upcoming_screenings(nhs_number)
    print("\nRecommended Screenings:", json.dumps(screenings, indent=2))