---
id: 001
title: Initial Constitution Ratification
stage: constitution
date: 2026-02-04
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: user
command: /sp.constitution
labels: ["constitution", "governance", "project-setup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - null
---

## Prompt

Project: Multi-user AI-assisted Todo Full-Stack Web Application

Core principles:
- Correctness over assumptions (no undocumented behavior)
- Spec-driven development (spec → plan → tasks → implementation)
- Security-first architecture (authentication and authorization enforced everywhere)
- Separation of concerns (frontend, backend, auth, database clearly isolated)
- Reproducibility (any reviewer can re-run and verify behavior)

Key standards:
- All features must be traceable to written specs
- No manual coding: all implementation generated via Claude Code
- REST API must strictly follow defined endpoints and HTTP semantics
- Authentication must use JWT-based stateless verification
- Task ownership must be enforced on every backend operation
- Errors must be explicit, consistent, and documented
- Environment configuration must be reproducible via env variables

Technology standards:
- Frontend: Next.js 16+ using App Router
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT enabled)
- API style: RESTful JSON APIs
- Spec format: Spec-Kit Plus compatible

Security requirements:
- All API endpoints require a valid JWT token
- JWT verification must occur in FastAPI middleware or dependencies
- Shared secret (BETTER_AUTH_SECRET) must be used consistently across services
- Users may only access or mutate their own tasks
- Requests without valid auth must return 401 Unauthorized
- ID spoofing via URL parameters must be prevented

Constraints:
- Must implement all 5 Basic Level Todo features
- Must support multiple concurrent users
- Must persist data across sessions
- Must work without shared frontend-backend session storage
- Must be deployable with environment-based configuration
- No hardcoded secrets or credentials

Quality standards:
- API responses must be predictable and schema-consistent
- Database models must reflect real-world constraints
- Code must be readable, minimal, and non-duplicative
- Logging and error handling must aid debugging

## Response snapshot

Created project constitution v1.0.0 for Todo Full-Stack Web Application with:

**5 Core Principles:**
1. Correctness Over Assumptions - explicit documentation required
2. Spec-Driven Development - spec → plan → tasks → implementation workflow
3. Security-First Architecture - JWT auth enforced everywhere
4. Separation of Concerns - frontend/backend/auth/database isolation
5. Reproducibility - environment-based configuration

**Additional Sections:**
- Technology Standards table (Next.js, FastAPI, SQLModel, Neon PostgreSQL, Better Auth)
- Security Requirements (SR-001 through SR-009)
- Constraints (C-001 through C-007)
- Quality Standards (API, Database, Code, Operational)
- Governance (amendment process, versioning policy, compliance review)

## Outcome

- Impact: Project constitution established, governance framework defined
- Tests: N/A (documentation artifact)
- Files: .specify/memory/constitution.md created
- Next prompts: /sp.specify to create first feature spec
- Reflection: Constitution provides clear guardrails for spec-driven development

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): standard constitution creation
- Next experiment (smallest change to try): Validate constitution check integration in plan template
