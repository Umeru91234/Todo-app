---
name: auth-skill
description: Handle authentication flows including signup, signin, password hashing, JWT tokens, and Better Auth integration. Use when building secure auth systems.
---

# Auth Skill – Secure Authentication & Authorization

## Instructions
Implement secure, production-ready authentication systems using modern best practices.

## 1. User Authentication
- Implement **Signup** and **Signin** flows
- Validate user input (email format, password strength)
- Handle authentication errors clearly (user already exists, invalid credentials)

## 2. Password Security
- Hash passwords using **bcrypt** or **argon2**
- Never store plain-text passwords
- Use secure salt rounds
- Compare hashed passwords safely during signin

## 3. JWT Tokens
- Generate **JWT access tokens**
- Optionally implement **refresh tokens**
- Use strong secrets stored in environment variables
- Set proper expiration times
- Verify and decode JWTs securely
- Protect private routes and APIs using JWT middleware

## 4. Better Auth Integration
- Integrate **Better Auth** for modern authentication workflows
- Configure providers correctly
- Manage sessions and tokens
- Support email/password and OAuth when required
- Follow Better Auth recommended patterns

## 5. Authorization
- Protect authenticated routes
- Implement **role-based access control (RBAC)** if needed
- Validate user sessions on both client and server

## 6. Best Practices
- Keep authentication logic modular
- Prevent common attacks (brute force, token leakage)
- Implement logout and token invalidation
- Use HTTPS and secure cookies when applicable
