# Email Threat Detection System

A full-stack web application that analyzes emails for cybersecurity threats using AI. Built with Django REST Framework backend and React frontend.

## Features

- 🛡️ **AI-Powered Analysis**: Uses OpenAI GPT-4 for intelligent threat detection
- 📊 **Real-time Dashboard**: View threat statistics and analysis history
- 🔍 **Pattern Detection**: Advanced pattern matching for common threats
- 📜 **Analysis History**: Track and review past email analyses
- 🐳 **Docker Ready**: Easy deployment with Docker Compose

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
