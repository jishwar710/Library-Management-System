# University Library Management System

A production-ready full-stack University Library Management System featuring a modern Material UI React frontend and a robust Django REST Framework backend.

---

## 📁 Project Structure

```text
Library-Management-System/
│
├── frontend/         # React + Vite frontend application (Material UI)
├── backend/          # Django REST Framework backend application
│   ├── config/       # Django project configuration module
│   ├── manage.py     # Django management script
│   ├── requirements.txt # Python dependencies
│   └── venv/         # Python virtual environment
├── database/         # Database migration scripts & schemas
├── docs/             # Documentation & API specs
├── README.md         # Project documentation
└── .gitignore        # Git ignore rules
```

---

## 🚀 Getting Started

### 1. Frontend (React / Vite)

```bash
cd frontend
npm install
npm run dev
```
Access the frontend UI at `http://localhost:3000/`.

### 2. Backend (Django)

```bash
cd backend

# Windows PowerShell virtualenv activation
.\venv\Scripts\Activate.ps1

# Run Django development server
python manage.py runserver
```
Access the backend API server at `http://127.0.0.1:8000/`.
