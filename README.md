# DiffDoc Analyzer

A simple full-stack application with:
- React + Vite frontend in `frontend/`
- FastAPI backend in `backend/`

## Run the frontend
cd frontend
npm install
npm run dev

## Run the backend
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
