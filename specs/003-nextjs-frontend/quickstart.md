# Quickstart: Frontend Web Application

**Feature**: 003-nextjs-frontend
**Date**: 2026-02-05

## Prerequisites

- Node.js 18+ and npm
- Backend running from 001-core-backend with JWT auth from 002-jwt-auth
- Neon PostgreSQL database configured

## Environment Variables

### Frontend (.env.local)

```bash
# Database (same as backend for Better Auth)
DATABASE_URL=postgresql://neondb_owner:password@host.neon.tech/neondb?sslmode=require

# Better Auth (MUST match backend JWT_SECRET)
BETTER_AUTH_SECRET=K7gNU3sdo+OL0wNhqoVWhr3g6s1xYv72ol/pe/Unols=
BETTER_AUTH_URL=http://localhost:3000

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**CRITICAL**: `BETTER_AUTH_SECRET` MUST match backend `JWT_SECRET` exactly!

## Setup Steps

### 1. Verify Backend is Running

```bash
# From backend/ directory
uvicorn app.main:app --reload --port 8000

# Test health endpoint
curl http://localhost:8000/health
# Expected: {"status":"healthy"}
```

### 2. Initialize Frontend

```bash
# From project root
cd frontend

# Install dependencies
npm install
```

### 3. Configure Environment

```bash
# Create .env.local file with the variables above
cp .env.example .env.local
# Edit .env.local with your values
```

### 4. Run Development Server

```bash
npm run dev
```

Frontend will be available at: http://localhost:3000

## Verification Steps

### 1. Test Registration

1. Navigate to http://localhost:3000/signup
2. Enter email, password (min 8 chars), and name
3. Submit form
4. Verify redirect to dashboard

### 2. Test Login

1. Navigate to http://localhost:3000/login
2. Enter registered credentials
3. Submit form
4. Verify redirect to dashboard with empty task list

### 3. Test Task Creation

1. On dashboard, enter a task title
2. Submit form
3. Verify task appears in list immediately

### 4. Test Task Completion

1. Click checkbox or "Complete" button on a pending task
2. Verify task status changes to completed
3. Refresh page - task remains completed

### 5. Test Task Deletion

1. Click delete button on a task
2. Confirm deletion
3. Verify task is removed from list

### 6. Test Logout

1. Click logout button
2. Verify redirect to login page
3. Try to access http://localhost:3000/dashboard
4. Verify redirect back to login

### 7. Test Multi-User Isolation

1. Register User A, create tasks
2. Logout
3. Register User B
4. Verify User B sees empty task list (not User A's tasks)

## Common Issues

### CORS Errors

**Symptom**: Network errors in browser console like "blocked by CORS policy"

**Solution**:
- Verify backend `ALLOWED_ORIGINS` includes `http://localhost:3000`
- Restart backend after changing CORS configuration

### "Authentication required" on all requests

**Symptom**: Every API call returns 401

**Solution**:
- Verify `BETTER_AUTH_SECRET` matches `JWT_SECRET` exactly
- Check that session is created on login (inspect cookies)
- Verify token is being sent in Authorization header (check Network tab)

### "Invalid token" errors

**Symptom**: Login works but API calls fail with 401

**Solution**:
- Verify token format in API client matches `Bearer {token}`
- Check backend JWT verification is using HS256 algorithm
- Confirm secrets match between services

### Better Auth database errors

**Symptom**: Registration/login fails with database errors

**Solution**:
- Verify `DATABASE_URL` in frontend `.env.local` is correct
- Check that Better Auth tables exist (user, session, account)
- Ensure database is accessible from frontend

### Redirect loops

**Symptom**: Page continuously redirects between login and dashboard

**Solution**:
- Check middleware matcher pattern
- Verify session cookie is being set
- Check protected route paths in middleware

## Project Structure After Setup

```
frontend/
├── app/
│   ├── (auth)/              # Public routes
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/         # Protected routes
│   │   └── dashboard/
│   └── api/auth/
├── components/
│   ├── auth/
│   ├── tasks/
│   └── ui/
├── lib/
├── types/
├── .env.local              # Your local config
└── package.json
```

## Next Steps

After setup:

1. Test complete user flow (register → login → tasks → logout)
2. Verify mobile responsiveness by resizing browser
3. Test error scenarios (wrong password, network offline, etc.)
4. Consider adding tests with Jest and React Testing Library
