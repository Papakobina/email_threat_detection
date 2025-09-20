# Email Threat Detection Dashboard

## Project Overview
Build a full-stack web application that analyzes emails for cybersecurity threats using AI. Users can paste email content and receive real-time threat analysis with detailed breakdowns and confidence scores.

## Tech Stack
- **Backend**: Django + Django REST Framework
- **Frontend**: React (Create React App)
- **Database**: PostgreSQL
- **AI**: OpenAI API (GPT-4) + custom threat detection logic
- **Deployment**: Docker + Docker Compose
- **Styling**: Tailwind CSS or Material-UI

## Core Features

### 1. Email Analysis Engine (Backend)
**Models** (`models.py`):
```python
class EmailAnalysis(models.Model):
    email_content = models.TextField()
    sender_email = models.EmailField(blank=True)
    subject = models.CharField(max_length=500, blank=True)
    threat_score = models.IntegerField()  # 0-100
    threats_detected = models.JSONField(default=list)
    analysis_details = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)
```

**API Endpoints**:
- `POST /api/analyze/` - Analyze email content
- `GET /api/history/` - Get analysis history
- `GET /api/stats/` - Get threat statistics

**Threat Detection Logic**:
1. **AI Analysis**: Send email to OpenAI API with prompt engineered for threat detection
2. **URL Scanning**: Extract and validate URLs using regex + VirusTotal API (optional)
3. **Sender Analysis**: Check domain reputation, SPF/DKIM validation
4. **Content Patterns**: Detect urgency keywords, financial requests, credential harvesting

### 2. React Frontend
**Components Structure**:
```
src/
├── components/
│   ├── EmailAnalyzer.jsx      # Main input form
│   ├── ThreatResults.jsx      # Display analysis results
│   ├── Dashboard.jsx          # Statistics overview
│   ├── HistoryTable.jsx       # Past analyses
│   └── ThreatVisualization.jsx # Charts/graphs
├── services/
│   └── api.js                 # API calls
└── App.jsx
```

**Key Features**:
- Email content input (textarea)
- Real-time analysis with loading states
- Color-coded threat levels (Green/Yellow/Red)
- Detailed threat breakdown with explanations
- Analysis history table
- Basic threat statistics dashboard

### 3. AI Integration
**OpenAI Prompt Template**:
```
Analyze this email for cybersecurity threats. Respond in JSON format:

Email Content: {email_content}

Required JSON Response:
{
  "threat_score": 0-100,
  "threat_level": "LOW|MEDIUM|HIGH",
  "threats_detected": ["phishing", "malware", "social_engineering"],
  "explanations": {
    "phishing": "Reason why this is phishing...",
    "social_engineering": "Specific tactics identified..."
  },
  "confidence": 0-100,
  "recommendations": ["action1", "action2"]
}
```

## Implementation Steps

### Phase 1: Backend Setup (Day 1)
1. Initialize Django project with DRF
2. Create EmailAnalysis model and migrate
3. Build basic API endpoint for email analysis
4. Integrate OpenAI API
5. Add basic threat detection logic

### Phase 2: Frontend Setup (Day 2)
1. Create React app with routing
2. Build EmailAnalyzer component with form
3. Implement API service layer
4. Create ThreatResults component
5. Add basic styling

### Phase 3: Enhancement (Day 3)
1. Add email parsing (extract sender, subject)
2. Implement history and statistics
3. Add URL scanning logic
4. Improve UI/UX with better visualizations
5. Dockerize the application

## Database Schema
```sql
-- PostgreSQL schema
CREATE TABLE email_analyses (
    id SERIAL PRIMARY KEY,
    email_content TEXT NOT NULL,
    sender_email VARCHAR(255),
    subject VARCHAR(500),
    threat_score INTEGER NOT NULL,
    threats_detected JSONB DEFAULT '[]',
    analysis_details JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_threat_score ON email_analyses(threat_score);
CREATE INDEX idx_created_at ON email_analyses(created_at);
```

## Environment Configuration
**Backend** (`.env`):
```
OPENAI_API_KEY=your_openai_key
DATABASE_URL=postgresql://user:pass@db:5432/email_threats
SECRET_KEY=your_django_secret
DEBUG=True
```

**Frontend** (`.env`):
```
REACT_APP_API_URL=http://localhost:8000/api
```

## Docker Setup
**docker-compose.yml**:
```yaml
version: '3.8'
services:
  db:
    image: postgres:13
    environment:
      POSTGRES_DB: email_threats
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ./backend
    ports:
      - "8000:8000"
    depends_on:
      - db
    volumes:
      - ./backend:/app
    env_file:
      - ./backend/.env

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
    env_file:
      - ./frontend/.env

volumes:
  postgres_data:
```

## Sample Threat Detection Results
```json
{
  "threat_score": 85,
  "threat_level": "HIGH",
  "threats_detected": ["phishing", "social_engineering"],
  "analysis_details": {
    "phishing": {
      "confidence": 90,
      "indicators": ["suspicious_domain", "credential_harvesting"],
      "explanation": "Email requests login credentials with urgent language"
    },
    "social_engineering": {
      "confidence": 80,
      "indicators": ["urgency_tactics", "authority_impersonation"],
      "explanation": "Impersonates IT department to create false urgency"
    }
  },
  "recommendations": [
    "Do not click any links",
    "Verify sender through alternative communication",
    "Report to IT security team"
  ]
}
```

## Success Metrics
- Successfully analyze emails with 80%+ accuracy
- Response time under 3 seconds for analysis
- Clean, professional UI that clearly communicates threat levels
- Proper error handling and loading states
- Dockerized deployment that runs locally

## Demo Flow
1. Show clean dashboard interface
2. Paste a phishing email example
3. Demonstrate real-time analysis
4. Walk through detailed threat breakdown
5. Show historical analysis and statistics
6. Highlight technical architecture and scalability considerations