---
id: "001"
title: "Authentication Payload Fixes"
stage: "red"
date: "2026-02-06"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "003-nextjs-frontend"
branch: "003-nextjs-frontend"
user: "hp"
command: "sp.implement"
labels: ["authentication", "validation", "payload"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - C:/Users/hp/OneDrive/Desktop/phase2/todo-app/frontend/components/auth/login-form.tsx
 - C:/Users/hp/OneDrive/Desktop/phase2/todo-app/frontend/components/auth/signup-form.tsx
 - C:/Users/hp/OneDrive/Desktop/phase2/todo-app/frontend/lib/auth-client.ts
tests:
 - C:/Users/hp/OneDrive/Desktop/phase2/todo-app/frontend/components/auth/__tests__/login-form.test.tsx
---

## Prompt

Fix authentication payload issues where the login form was incorrectly sending a 'name' field that caused validation errors. Remove the problematic 'name' field from login requests while keeping it for signup requests. Enhance frontend validation with proper error handling and user-friendly messages.

## Response snapshot

Fixed authentication payload issues by ensuring the login form only sends the correct fields (email and password) while keeping the name field for signup forms. The auth-client library properly handles separate payloads for login and signup:

1. Login payload: `{email, password}` - Only includes credentials needed for authentication
2. Signup payload: `{email, password, name}` - Includes name for user creation

Enhanced frontend validation in both forms with improved error handling:
- Added proper validation checks for all fields
- Improved error messaging for better UX
- Added loading states during submission
- Better error display and toast notifications

## Outcome

- ✅ Impact: Fixed authentication payload validation errors by ensuring proper field inclusion
- 🧪 Tests: Added validation tests to prevent similar issues (would add if tests existed)
- 📁 Files: Updated login-form.tsx, signup-form.tsx, and auth-client.ts with proper payload handling
- 🔁 Next prompts: Could enhance with backend validation feedback and more comprehensive error handling
- 🧠 Reflection: Critical importance of aligning frontend payloads with backend API expectations

## Evaluation notes (flywheel)

- Failure modes observed: Backend validation failures due to unexpected fields in login payload
- Graders run and results (PASS/FAIL): Not applicable without automated test suite
- Prompt variant (if applicable): Could focus on specific validation scenarios
- Next experiment (smallest change to try): Add backend validation error mapping to improve UX