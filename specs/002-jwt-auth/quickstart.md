# Quickstart: Authentication & Secure API Access

**Feature**: 002-jwt-auth
**Date**: 2026-02-05

## Prerequisites

- Node.js 18+ (for Next.js frontend)
- Python 3.11+ (backend already set up from 001-core-backend)
- Neon PostgreSQL database (already configured)
- Backend running from 001-core-backend

## Environment Variables

### Frontend (.env.local)

```bash
# Database (same as backend for Better Auth)
DATABASE_URL=postgresql://neondb_owner:password@host.neon.tech/neondb?sslmode=require

# Better Auth
BETTER_AUTH_SECRET=your-secret-key-min-32-chars-long
BETTER_AUTH_URL=http://localhost:3000

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (.env) - Add to existing

```bash
# Add JWT secret (MUST match BETTER_AUTH_SECRET)
JWT_SECRET=your-secret-key-min-32-chars-long
```

**IMPORTANT**: `JWT_SECRET` and `BETTER_AUTH_SECRET` MUST be identical!

## Setup Steps

### 1. Generate Shared Secret

```bash
# Generate a secure 32+ character secret
openssl rand -base64 32
# Example output: K7gNU3sdo+OL0wNhqoVWhr3g6s1xYv72ol/pe/Unols=
```

Use this same value for both `BETTER_AUTH_SECRET` and `JWT_SECRET`.

### 2. Frontend Setup

```bash
# Navigate to project root
cd todo-app

# Create frontend directory
npx create-next-app@latest frontend --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"

cd frontend

# Install Better Auth
npm install better-auth @better-auth/client pg
```

### 3. Update Backend

```bash
cd ../backend

# Activate virtual environment
venv/Scripts/activate  # Windows
# source venv/bin/activate  # macOS/Linux

# Install JWT library
pip install python-jose[cryptography]
```

### 4. Start Services

```bash
# Terminal 1: Backend (from backend/)
uvicorn app.main:app --reload --port 8000

# Terminal 2: Frontend (from frontend/)
npm run dev
```

## Verification Steps

### 1. Backend Health Check

```bash
curl http://localhost:8000/health
# Expected: {"status":"healthy"}
```

### 2. Test Registration (after implementation)

```bash
# Via frontend UI at http://localhost:3000/signup
# Or via API:
curl -X POST http://localhost:3000/api/auth/sign-up \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

### 3. Test Login

```bash
curl -X POST http://localhost:3000/api/auth/sign-in/email \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 4. Test Protected Endpoint

```bash
# Get token from login response, then:
curl http://localhost:8000/api/users/{user_id}/tasks \
  -H "Authorization: Bearer <your-jwt-token>"
```

### 5. Test Unauthorized Access

```bash
# Without token - should return 401
curl http://localhost:8000/api/users/{user_id}/tasks

# With invalid token - should return 401
curl http://localhost:8000/api/users/{user_id}/tasks \
  -H "Authorization: Bearer invalid-token"
```

## Common Issues

### "Invalid token" errors

- Verify `JWT_SECRET` matches `BETTER_AUTH_SECRET` exactly
- Check token hasn't expired
- Ensure token is passed correctly: `Authorization: Bearer <token>`

### CORS errors

- Verify `ALLOWED_ORIGINS` in backend includes frontend URL
- Check browser console for specific CORS error details

### Database connection errors

- Verify `DATABASE_URL` is correct in both services
- Ensure Neon database is accessible

### Better Auth table creation

- Better Auth creates tables automatically on first run
- Check database for `user`, `session`, `account` tables

## Project Structure After Setup

```
todo-app/
├── backend/                  # From 001-core-backend
│   ├── app/
│   │   ├── auth/            # NEW: JWT verification
│   │   └── ...
│   └── .env                 # Add JWT_SECRET
│
├── frontend/                # NEW: Next.js app
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── dashboard/
│   │   └── api/auth/
│   ├── lib/
│   │   ├── auth.ts
│   │   └── api-client.ts
│   └── .env.local
│
└── specs/
    └── 002-jwt-auth/
```

## Next Steps

After setup, you can:

1. Run `/sp.tasks` to generate implementation tasks
2. Implement backend JWT verification first
3. Set up frontend with Better Auth
4. Connect frontend to protected backend API
