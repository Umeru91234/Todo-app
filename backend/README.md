# Todo API Backend for Hugging Face Spaces

FastAPI backend service for managing user-scoped todo tasks, optimized for Hugging Face Spaces deployment.

## Prerequisites

- Python 3.11+
- Neon PostgreSQL database

## Local Development Setup

### 1. Create Virtual Environment

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure Environment

```bash
cp .env.example .env
# Edit .env with your Neon database credentials
```

### 4. Run the Server locally

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Hugging Face Spaces Deployment

### Automatic Configuration (Recommended)

Hugging Face Spaces will automatically detect and run the application. Simply ensure the following:

1. The `requirements.txt` file contains all necessary dependencies
2. The application reads the `PORT` environment variable
3. The application binds to `0.0.0.0` instead of `localhost`

### Docker-based Deployment

Create a `Dockerfile` in your repository root:

```Dockerfile
FROM python:3.10-slim

WORKDIR /app

COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE $PORT

CMD ["python", "-m", "uvicorn", "backend.app.main:app", "--host", "0.0.0.0", "--port", "$PORT"]
```

### Hugging Face Space SDK Approach

Alternatively, use the Hugging Face Space SDK by creating an `app.py` file in the repository root:

```python
from backend.app.main import app

# The app object will be served by Hugging Face Spaces
```

## Environment Variables for Hugging Face Spaces

The application will read these environment variables that Hugging Face Spaces automatically provides:

| Variable | Purpose |
|----------|---------|
| PORT | Port number assigned by Hugging Face Spaces (read-only) |
| HOST | Bind address (usually 0.0.0.0) |

For database and other configurations, you need to set these manually in the Spaces secrets:

| Variable | Required | Description |
|----------|----------|-------------|
| DATABASE_URL | Yes | Neon PostgreSQL connection string |
| JWT_SECRET | Yes | Secret key for JWT tokens (should match frontend) |
| ALLOWED_ORIGINS | No | CORS allowed origins (comma-separated) |

## API Documentation

- Swagger UI: http://localhost:8000/docs (local) or your-spaces-url.hf.space/docs
- ReDoc: http://localhost:8000/redoc (local) or your-spaces-url.hf.space/redoc
- OpenAPI JSON: http://localhost:8000/openapi.json (local) or your-spaces-url.hf.space/openapi.json

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Health check |
| POST | /api/auth/sign-up/email | User registration |
| POST | /api/auth/sign-in/email | User login |
| GET | /api/tasks | List user's tasks |
| POST | /api/tasks | Create task |
| GET | /api/tasks/{task_id} | Get task |
| PUT | /api/tasks/{task_id} | Update task |
| DELETE | /api/tasks/{task_id} | Delete task |

## Hugging Face Spaces Best Practices

1. **Graceful Startup/Shutdown**: The application handles the Hugging Face Spaces lifecycle properly
2. **Port Configuration**: The app reads the PORT environment variable automatically
3. **Error Handling**: Proper asyncio cancellation handling to prevent `CancelledError`
4. **Resource Efficiency**: Optimized for Spaces' resource constraints
5. **Environment Detection**: Automatically detects deployment environment

## Quick Test

```bash
# Health check
curl "http://localhost:8000/health"

# API documentation
curl "http://localhost:8000/docs"
```