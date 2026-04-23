# Team Task Management System

A full-stack task management application built with Django REST Framework and React.

## Tech Stack
- **Backend:** Python, Django, Django REST Framework, JWT Authentication
- **Frontend:** React (Vite), Axios, React Router DOM

## Features
- JWT Login Authentication
- Add / Delete / Update Task Status
- Search Tasks by Title
- RESTful API

## Project Structure
Task_Management/
├── backend/      # Django REST Framework
└── frontend/     # React + Vite

## Backend Setup

```bash
# 1. Create and activate virtual environment
python -m venv venv
venv\Scripts\activate        # Windows

# 2. Install dependencies
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers

# 3. Go into backend folder
cd backend

# 4. Run migrations
python manage.py makemigrations
python manage.py migrate

# 5. Create superuser
python manage.py createsuperuser

# 6. Start server
python manage.py runserver
```

Backend runs at: http://localhost:8000

## Frontend Setup

```bash
# 1. Go into frontend folder
cd frontend

# 2. Install dependencies
npm install

# 3. Start server
npm run dev
```

Frontend runs at: http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/login/ | Login and get JWT token |
| GET | /api/tasks/ | Get all tasks |
| POST | /api/tasks/ | Add new task |
| PUT | /api/tasks/:id/ | Update task status |
| DELETE | /api/tasks/:id/ | Delete task |

## Login
Use the superuser credentials created during setup to login.