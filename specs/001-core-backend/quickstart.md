# Quickstart: Core Backend & Persistent Data Layer

**Feature**: 001-core-backend
**Date**: 2026-02-05

## Prerequisites

- Python 3.11 or higher
- Neon PostgreSQL account with database created
- Git

## Setup Steps

### 1. Clone and Navigate

```bash
cd todo-app
git checkout 001-core-backend
```

### 2. Create Python Virtual Environment

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment

Create `.env` file in the `backend/` directory:

```bash
cp .env.example .env
```

Edit `.env` with your Neon credentials:

```env
# Database
DATABASE_URL=postgresql+asyncpg://username:password@host.neon.tech/dbname?sslmode=require

# Server
HOST=0.0.0.0
PORT=8000
DEBUG=true

# CORS (comma-separated origins)
ALLOWED_ORIGINS=http://localhost:3000
```

### 5. Initialize Database

The database tables are created automatically on first startup via SQLModel.

### 6. Run the Server

```bash
# Development mode with auto-reload
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 7. Verify Installation

Open browser to: http://localhost:8000/docs

You should see the Swagger UI with all API endpoints.

## Quick Test

Create a test task using curl:

```bash
# Create a task
curl -X POST "http://localhost:8000/api/users/550e8400-e29b-41d4-a716-446655440000/tasks" \
  -H "Content-Type: application/json" \
  -d '{"title": "Test task", "description": "Testing the API"}'

# List tasks
curl "http://localhost:8000/api/users/550e8400-e29b-41d4-a716-446655440000/tasks"
```

## Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_URL` | Yes | - | Neon PostgreSQL connection string |
| `HOST` | No | 0.0.0.0 | Server bind address |
| `PORT` | No | 8000 | Server port |
| `DEBUG` | No | false | Enable debug mode |
| `ALLOWED_ORIGINS` | No | * | CORS allowed origins |

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py           # FastAPI app entry point
│   ├── config.py         # Environment configuration
│   ├── database.py       # Database connection
│   ├── models/
│   │   └── task.py       # SQLModel Task model
│   ├── schemas/
│   │   └── task.py       # Pydantic schemas
│   ├── api/
│   │   ├── deps.py       # Dependencies
│   │   └── routes/
│   │       └── tasks.py  # Task endpoints
│   └── services/
│       └── task_service.py
├── tests/
├── requirements.txt
├── .env.example
└── .env                  # Your local config (gitignored)
```

## Common Issues

### Connection Refused

- Verify `DATABASE_URL` is correct
- Check Neon dashboard for connection details
- Ensure `?sslmode=require` is in the URL

### Import Errors

- Ensure virtual environment is activated
- Run `pip install -r requirements.txt` again

### Port Already in Use

- Change `PORT` in `.env` or stop the other process
- Use `lsof -i :8000` (macOS/Linux) or `netstat -ano | findstr :8000` (Windows)

## Next Steps

After setup, you can:

1. Test all CRUD endpoints via Swagger UI
2. Run tests: `pytest`
3. Proceed to authentication feature (002-auth)
