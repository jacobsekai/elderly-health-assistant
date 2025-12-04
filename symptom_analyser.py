"""
Symptom analysis service for Elderly Health Assistant
This module provides intelligent symptom analysis for elderly patients
"""

import re
from typing import Dict, List, Tuple
import json

class SymptomAnalyzer:
    def __init__(self):
        self.condition_patterns = self.load_patterns()
        self.emergency_keywords = [
            "chest pain", "severe pain", "can't breathe", "difficulty breathing",
            "fainting", "passed out", "unconscious", "severe bleeding",
            "stroke", "heart attack", "sudden weakness", "sudden confusion",
            "severe headache", "sudden vision loss"
        ]
        
        self.elderly_conditions = {
            "heart_disease": {
                "keywords": ["chest pain", "shortness of breath", "palpitations", 
                           "fatigue", "swelling", "dizziness", "lightheaded"],
                "urgency_score": 8,
                "recommendation": "Cardiology evaluation within 3 days"
            },
            "diabetes": {
                "keywords": ["thirst", "thirsty", "frequent urination", "fatigue", 
                           "blurred vision", "slow healing", "numbness", "tingling"],
                "urgency_score": 6,
                "recommendation": "Blood glucose monitoring and diabetes review"
            },
            "arthritis": {
                "keywords": ["joint pain", "stiffness", "swelling", "reduced motion",
                           "aching joints", "morning stiffness"],
                "urgency_score": 4,
                "recommendation": "Rheumatology follow-up within 2 weeks"
            },
            "hypertension": {
                "keywords": ["headache", "dizziness", "nosebleeds", "shortness of breath",
                           "flushing", "visual changes"],
                "urgency_score": 7,
                "recommendation": "Blood pressure monitoring and GP appointment"
            },
            "cancer_symptoms": {
                "keywords": ["unexplained weight loss", "fatigue", "persistent pain",
                           "lump", "changes in bowel", "changes in bladder",
                           "persistent cough", "difficulty swallowing"],
                "urgency_score": 7,
                "recommendation": "GP evaluation for possible screening"
            },
            "respiratory": {
                "keywords": ["cough", "shortness of breath", "wheezing", "chest tightness"],
                "urgency_score": 6,
                "recommendation": "Respiratory assessment if persistent"
            },
            "neurological": {
                "keywords": ["confusion", "memory loss", "balance problems", "falls",
                           "tremor", "slurred speech"],
                "urgency_score": 7,
                "recommendation": "Neurology evaluation if new symptoms"
            }
        }
    
    def load_patterns(self) -> Dict:
        """Load symptom patterns from file or database"""
        # In production, load from database or ML model
        return {}
    
    def analyze_symptoms(self, text: str, age: int = 65) -> Dict:
        """
        Analyze symptoms text and provide assessment
        
        Args:
            text: Description of symptoms
            age: Patient age (default 65 for elderly)
        
        Returns:
            Dictionary with analysis results
        """
        text_lower = text.lower()
        
        # Check for emergency keywords
        is_emergency = self.check_emergency(text_lower)
        
        # Detect conditions
        detected_conditions = self.detect_conditions(text_lower)
        
        # Calculate urgency score
        urgency_score = self.calculate_urgency(detected_conditions, is_emergency)
        
        # Generate guidance
        guidance = self.generate_guidance(detected_conditions, urgency_score, age)
        
        return {
            "is_emergency": is_emergency,
            "detected_conditions": detected_conditions,
            "urgency_score": urgency_score,
            "urgency_level": self.get_urgency_level(urgency_score),
            "guidance": guidance,
            "recommended_actions": self.get_recommended_actions(detected_conditions, urgency_score),
            "timestamp": self.get_timestamp()
        }
    
    def check_emergency(self, text: str) -> bool:
        """Check if symptoms indicate emergency"""
        for keyword in self.emergency_keywords:
            if keyword in text:
                return True
        return False
    
    def detect_conditions(self, text: str) -> List[Dict]:
        """Detect possible medical conditions from symptoms"""
        detected = []
        
        for condition_name, condition_data in self.elderly_conditions.items():
            matches = []
            for keyword in condition_data["keywords"]:
                if keyword in text:
                    matches.append(keyword)
            
            if matches:
                detected.append({
                    "condition": condition_name.replace("_", " ").title(),
                    "keywords_found": matches,
                    "confidence": min(len(matches) / len(condition_data["keywords"]) * 100, 100),
                    "urgency_score": condition_data["urgency_score"],
                    "recommendation": condition_data["recommendation"]
                })
        
        return detected
    
    def calculate_urgency(self, conditions: List[Dict], is_emergency: bool) -> int:
        """Calculate urgency score from 1-10"""
        if is_emergency:
            return 10
        
        if not conditions:
            return 3
        
        # Use highest urgency score from detected conditions
        max_urgency = max([cond.get("urgency_score", 0) for cond in conditions])
        
        # Adjust based on number of conditions
        condition_count = len(conditions)
        if condition_count > 1:
            max_urgency = min(max_urgency + 1, 10)
        
        return max_urgency
    
    def get_urgency_level(self, score: int) -> str:
        """Convert numeric score to urgency level"""
        if score >= 9:
            return "Emergency - Seek immediate care"
        elif score >= 7:
            return "Urgent - Contact healthcare within 24 hours"
        elif score >= 5:
            return "Moderate - Schedule appointment within 3 days"
        else:
            return "Routine - Follow up if symptoms persist"
    
    def generate_guidance(self, conditions: List[Dict], urgency_score: int, age: int) -> str:
        """Generate guidance text based on analysis"""
        
        if urgency_score >= 9:
            return "Based on your symptoms, immediate medical attention is required. Call 999 or go to A&E immediately."
        
        if not conditions:
            return "Continue to monitor symptoms. Contact your GP if symptoms persist beyond 48 hours or worsen."
        
        # Generate condition-specific guidance
        condition_names = [cond["condition"] for cond in conditions]
        
        if len(condition_names) > 1:
            conditions_text = ", ".join(condition_names[:-1]) + " and " + condition_names[-1]
            guidance = f"Your symptoms may relate to {conditions_text}. "
        else:
            guidance = f"Your symptoms may relate to {condition_names[0]}. "
        
        # Add age-specific advice for elderly patients
        if age >= 60:
            guidance += "Given your age, it's important to address these symptoms promptly. "
        
        # Add specific recommendations
        if urgency_score >= 7:
            guidance += "Please contact your healthcare provider within 24 hours."
        elif urgency_score >= 5:
            guidance += "Schedule an appointment with your GP within the next 3 days."
        else:
            guidance += "Monitor your symptoms and schedule a routine appointment if they don't improve."
        
        return guidance
    
    def get_recommended_actions(self, conditions: List[Dict], urgency_score: int) -> List[str]:
        """Get list of recommended actions"""
        actions = []
        
        if urgency_score >= 9:
            actions = [
                "Call 999 immediately",
                "Do not drive yourself to hospital",
                "Have someone stay with you",
                "Take emergency medication if prescribed"
            ]
        elif urgency_score >= 7:
            actions = [
                "Contact your GP practice urgently",
                "Use NHS 111 online or call 111",
                "Monitor symptoms closely",
                "Rest and avoid exertion"
            ]
        else:
            actions = [
                "Schedule a GP appointment",
                "Monitor and record symptoms",
                "Take regular measurements if applicable",
                "Follow up if symptoms worsen"
            ]
        
        # Add condition-specific actions
        condition_actions = {
            "Heart Disease": ["Check blood pressure", "Rest immediately if chest pain occurs"],
            "Diabetes": ["Check blood glucose", "Stay hydrated", "Follow sick day rules"],
            "Hypertension": ["Monitor BP twice daily", "Reduce salt intake", "Avoid caffeine"],
            "Arthritis": ["Apply heat/ice as appropriate", "Gentle stretching", "Use assistive devices"]
        }
        
        for condition in conditions:
            cond_name = condition["condition"]
            if cond_name in condition_actions:
                actions.extend(condition_actions[cond_name])
        
        # Remove duplicates
        return list(dict.fromkeys(actions))
    
    def get_timestamp(self):
        """Get current timestamp in ISO format"""
        from datetime import datetime
        return datetime.now().isoformat()

# Example usage
if __name__ == "__main__":
    analyzer = SymptomAnalyzer()
    
    test_symptoms = "I've been having chest pain and shortness of breath for the past hour. Also feeling dizzy."
    
    result = analyzer.analyze_symptoms(test_symptoms, age=72)
    print(json.dumps(result, indent=2))