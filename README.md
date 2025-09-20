# Email Threat Detection System

A production-ready, full-stack cybersecurity application that analyzes emails for threats using AI-powered detection. Built with Django REST Framework backend, React frontend, and containerized with Docker.

![Tech Stack](https://img.shields.io/badge/Django-092E20?style=flat&logo=django&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2CA5E0?style=flat&logo=docker&logoColor=white) ![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=flat&logo=openai&logoColor=white)

## ✨ Features

- 🛡️ **AI-Powered Analysis**: Dual-path threat detection with OpenAI GPT-3.5-turbo and pattern-based fallback
- 📊 **Real-time Dashboard**: Interactive statistics and threat trend visualization
- 🔍 **Advanced Detection**: Identifies phishing, social engineering, malware, and suspicious URLs
- 📜 **Analysis History**: Complete audit trail with detailed threat breakdowns
- 🚀 **Production Ready**: Containerized deployment with PostgreSQL and health checks
- 🔄 **Graceful Degradation**: Continues operating even when AI services are unavailable

## � Application Screenshots

### Email Analysis Interface
![Email Analyzer](Images/EmailAnalyzerTab.png)
*Real-time email threat analysis with AI-powered detection and detailed threat breakdowns*

### Interactive Dashboard
![Dashboard](Images/Dashboard.png)
*Statistics overview with threat distribution and system metrics*

### Analysis History
![History Table](Images/HistoryTab.png)
*Complete audit trail of analyzed emails with threat scores and timestamps*

## Quick Start

### Prerequisites
- Docker and Docker Compose
- OpenAI API Key

### Setup Instructions

1. **Clone the project** (files are already created in your workspace)

2. **Configure Environment Variables**:
   
   Edit `backend/.env`:
   ```env
   OPENAI_API_KEY=your-actual-openai-api-key-here
   ```
   
   The frontend `.env` file should work as-is for local development.

3. **Start the Application**:
   ```bash
   cd c:\Users\Papak\Documents\lanchain\email_threat_detection
   docker-compose up --build
   ```

4. **Access the Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000/api
   - Admin Panel: http://localhost:8000/admin

5. **Create Admin User** (optional):
   ```bash
   docker-compose exec backend python manage.py createsuperuser
   ```

## API Endpoints

- `POST /api/analyze/` - Analyze email content
- `GET /api/history/` - Get analysis history
- `GET /api/stats/` - Get threat statistics

## Sample Email for Testing

Try analyzing this phishing email example:

```
Subject: URGENT: Your Account Will Be Suspended

Dear Customer,

Your account security has been compromised. We detected suspicious activity and your account will be suspended within 24 hours unless you verify your identity immediately.

Click here to verify: http://bit.ly/verify-account-now

Please provide your login credentials to confirm your identity. Failure to do so will result in permanent account closure.

Act now to avoid account suspension!

Best regards,
Security Team
```

## Project Structure

```
email_threat_detection/
├── backend/                 # Django REST API
│   ├── email_threats/      # Main Django project
│   ├── analyzer/           # Email analysis app
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   └── App.jsx
│   ├── package.json
│   ├── Dockerfile
│   └── .env
├── docker-compose.yml
└── README.md
```

## Development

### Backend Development
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend Development
```bash
cd frontend
npm install
npm start
```

### Database Migrations
```bash
docker-compose exec backend python manage.py makemigrations
docker-compose exec backend python manage.py migrate
```

## Threat Detection Features

The system detects various email threats including:
- **Phishing**: Credential harvesting attempts
- **Social Engineering**: Urgency tactics and authority impersonation
- **Suspicious Links**: Shortened URLs and suspicious domains
- **Malicious Content**: Pattern-based detection of malicious indicators

## Architecture

- **Backend**: Django REST Framework with PostgreSQL
- **Frontend**: React with modern hooks and responsive design
- **AI Integration**: OpenAI GPT-4 for intelligent analysis
- **Deployment**: Docker containers with Docker Compose
- **Database**: PostgreSQL for storing analysis results

## Security Considerations

- All email content is processed locally
- API keys are managed through environment variables
- CORS is configured for development (adjust for production)
- Input validation on all API endpoints

## Production Deployment

For production deployment:
1. Set `DEBUG=False` in backend/.env
2. Configure proper CORS origins
3. Use a production WSGI server like Gunicorn
4. Set up proper SSL certificates
5. Use environment-specific secrets management

## Troubleshooting

### Common Issues

1. **OpenAI API Errors**: Check your API key and ensure you have credits
2. **Database Connection**: Ensure PostgreSQL is running and accessible
3. **CORS Issues**: Check CORS configuration in Django settings
4. **Port Conflicts**: Ensure ports 3000, 8000, and 5432 are available

### Logs
```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs backend
docker-compose logs frontend
```

## License

This project is for educational and demonstration purposes.
