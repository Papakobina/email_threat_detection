import os
import json
import re
import requests
from typing import Dict, List
from django.conf import settings


class ThreatAnalyzer:
    def __init__(self):
        self.openai_api_key = os.getenv('OPENAI_API_KEY')
    
    def analyze_email(self, email_content: str, sender_email: str = "", subject: str = "") -> Dict:
        """
        Analyze email content for threats using OpenAI API
        """
        try:
            # Create prompt for AI analysis
            prompt = self._create_analysis_prompt(email_content, sender_email, subject)
            
            # Call OpenAI API using requests
            headers = {
                'Authorization': f'Bearer {self.openai_api_key}',
                'Content-Type': 'application/json',
            }
            
            data = {
                'model': 'gpt-3.5-turbo',  # Using gpt-3.5-turbo as it's more reliable
                'messages': [
                    {"role": "system", "content": "You are a cybersecurity expert analyzing emails for threats."},
                    {"role": "user", "content": prompt}
                ],
                'max_tokens': 1500,
                'temperature': 0.1
            }
            
            response = requests.post(
                'https://api.openai.com/v1/chat/completions',
                headers=headers,
                json=data,
                timeout=30
            )
            
            if response.status_code == 200:
                response_data = response.json()
                ai_result = self._parse_ai_response(response_data['choices'][0]['message']['content'])
            else:
                # Fallback if API fails
                raise Exception(f"OpenAI API error: {response.status_code}")
            
            # Add basic pattern analysis
            pattern_analysis = self._analyze_patterns(email_content, sender_email, subject)
            
            # Combine results
            return self._combine_analysis(ai_result, pattern_analysis)
            
        except Exception as e:
            # Fallback to pattern-only analysis
            return self._fallback_analysis(email_content, sender_email, subject)
    
    def _create_analysis_prompt(self, email_content: str, sender_email: str, subject: str) -> str:
        return f"""
Analyze this email for cybersecurity threats. Respond ONLY in valid JSON format:

Email Content: {email_content}
Sender: {sender_email}
Subject: {subject}

Required JSON Response Format:
{{
  "threat_score": 0-100,
  "threat_level": "LOW|MEDIUM|HIGH",
  "threats_detected": ["phishing", "malware", "social_engineering"],
  "explanations": {{
    "phishing": "Specific reason why this indicates phishing...",
    "social_engineering": "Specific tactics identified..."
  }},
  "confidence": 0-100,
  "recommendations": ["action1", "action2"]
}}
"""
    
    def _parse_ai_response(self, response_text: str) -> Dict:
        try:
            # Clean response and extract JSON
            cleaned = response_text.strip()
            if cleaned.startswith('```json'):
                cleaned = cleaned[7:-3]
            elif cleaned.startswith('```'):
                cleaned = cleaned[3:-3]
            
            return json.loads(cleaned)
        except:
            return self._default_response()
    
    def _analyze_patterns(self, email_content: str, sender_email: str, subject: str) -> Dict:
        """Basic pattern-based threat detection"""
        threats = []
        explanations = {}
        score = 0
        
        content_lower = email_content.lower()
        subject_lower = subject.lower()
        
        # Phishing indicators
        phishing_keywords = ['verify account', 'suspended', 'click here', 'urgent', 'immediate action', 'confirm identity']
        if any(keyword in content_lower for keyword in phishing_keywords):
            threats.append('phishing')
            explanations['phishing'] = 'Contains common phishing keywords'
            score += 30
        
        # Suspicious URLs
        url_pattern = r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+'
        urls = re.findall(url_pattern, email_content)
        suspicious_domains = ['bit.ly', 'tinyurl.com', 'short.link']
        if any(domain in url for url in urls for domain in suspicious_domains):
            threats.append('suspicious_links')
            explanations['suspicious_links'] = 'Contains shortened URLs'
            score += 25
        
        # Social engineering
        urgency_words = ['urgent', 'immediate', 'expire', 'deadline', 'act now']
        if any(word in content_lower or word in subject_lower for word in urgency_words):
            threats.append('social_engineering')
            explanations['social_engineering'] = 'Uses urgency tactics'
            score += 20
        
        # Sender analysis
        if sender_email and not self._is_trusted_domain(sender_email):
            score += 10
        
        return {
            'pattern_threats': threats,
            'pattern_explanations': explanations,
            'pattern_score': min(score, 100)
        }
    
    def _is_trusted_domain(self, email: str) -> bool:
        trusted_domains = ['gmail.com', 'outlook.com', 'company.com']  # Add your trusted domains
        domain = email.split('@')[-1] if '@' in email else ''
        return domain.lower() in trusted_domains
    
    def _combine_analysis(self, ai_result: Dict, pattern_analysis: Dict) -> Dict:
        """Combine AI and pattern analysis results"""
        # Use AI result as base
        combined = ai_result.copy()
        
        # Merge threats
        ai_threats = set(ai_result.get('threats_detected', []))
        pattern_threats = set(pattern_analysis.get('pattern_threats', []))
        combined['threats_detected'] = list(ai_threats.union(pattern_threats))
        
        # Adjust score based on pattern analysis
        ai_score = ai_result.get('threat_score', 0)
        pattern_score = pattern_analysis.get('pattern_score', 0)
        combined['threat_score'] = min(max(ai_score, pattern_score), 100)
        
        # Update threat level
        score = combined['threat_score']
        if score >= 70:
            combined['threat_level'] = 'HIGH'
        elif score >= 40:
            combined['threat_level'] = 'MEDIUM'
        else:
            combined['threat_level'] = 'LOW'
        
        return combined
    
    def _fallback_analysis(self, email_content: str, sender_email: str, subject: str) -> Dict:
        """Fallback analysis when AI fails"""
        pattern_analysis = self._analyze_patterns(email_content, sender_email, subject)
        
        score = pattern_analysis['pattern_score']
        threats = pattern_analysis['pattern_threats']
        
        return {
            'threat_score': score,
            'threat_level': 'HIGH' if score >= 70 else 'MEDIUM' if score >= 40 else 'LOW',
            'threats_detected': threats,
            'explanations': pattern_analysis['pattern_explanations'],
            'confidence': 70,  # Lower confidence for pattern-only
            'recommendations': self._get_recommendations(threats, score)
        }
    
    def _get_recommendations(self, threats: List[str], score: int) -> List[str]:
        recommendations = []
        
        if score >= 70:
            recommendations.extend([
                "Do not click any links in this email",
                "Do not provide any personal information",
                "Report this email as suspicious"
            ])
        elif score >= 40:
            recommendations.extend([
                "Verify sender through alternative communication",
                "Be cautious with any links or attachments"
            ])
        else:
            recommendations.append("Email appears safe, but always be cautious")
        
        if 'phishing' in threats:
            recommendations.append("Never enter credentials from email links")
        
        return recommendations
    
    def _default_response(self) -> Dict:
        return {
            'threat_score': 50,
            'threat_level': 'MEDIUM',
            'threats_detected': ['unknown'],
            'explanations': {'unknown': 'Unable to analyze email content'},
            'confidence': 30,
            'recommendations': ['Manual review recommended']
        }
