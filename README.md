# EdgeTwin

Integrated Industry 4.0 predictive maintenance application for EdgeTwin.

## Stack

- React 19 with Vite
- Tailwind CSS
- React Router DOM
- TanStack Query
- Axios with JWT interceptor
- React Hook Form
- Recharts
- Framer Motion
- React Icons
- Socket.IO Client
- Context API for auth and app state

## Frontend

```bash
npm install
npm run dev
```

Create `.env` from `.env.example` and set `VITE_API_BASE_URL=http://localhost:5000`.

## Backend

```bash
cd backend
npm install
copy .env.example .env
npm run seed
npm run dev
```

## ML Service

```bash
cd "ML/Tata Hackathon"
pip install -r requirements.txt
python predict.py
```

The backend calls `POST http://127.0.0.1:5001/predict` by default so it does not conflict with the Node backend on port `5000`.

## Machine Simulator

```bash
cd Machine
npm install
node index.js
```

The simulator posts telemetry to `http://localhost:5000/api/sensors`.

## Backend Contract

The UI calls API services from `src/services` only. Mock fallback data lives in `src/mocks` and can be disabled with:

```env
VITE_ENABLE_MOCKS=false
```

Expected endpoints include `/api/auth/login`, `/api/dashboard`, `/api/machines`, `/api/sensors/live`, `/api/predictions`, `/api/alerts`, `/api/maintenance`, `/api/chat`, and `/api/report`.

## Docker

```bash
docker compose up --build
```
