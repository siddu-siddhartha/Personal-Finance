# Personal Finance Tracker

React frontend + Flask backend with SQLite, Pandas analysis, Plotly/Recharts viz.

## Architecture
User -> React UI -> Flask API -> Pandas -> SQLite -> Charts/Reports.

## Setup
### Backend (Windows)
```
cd backend
python -m venv venv
venv\\Scripts\\activate
pip install -r requirements.txt
copy .env.example .env
python run.py  # http://localhost:5000
```

**Test backend:** curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\",\"password\":\"password\"}"

### Frontend
**New terminal:**
```
cd frontend
npm install
npm run dev  # http://localhost:3000 (proxies /api to backend)
```

Frontend login/register -> dashboard add transactions -> see charts update.

## Features
- User auth (register/login)
- CRUD transactions (income/expense, categories)
- Dashboard: summaries, charts (category pie, trend line)
- API: localhost:5000 (docs at /swagger if added)

## Tech
- Frontend: React + Vite + React Router + Tailwind + Recharts + Axios
- Backend: Flask + SQLAlchemy + JWT + Pandas + Plotly + CORS
