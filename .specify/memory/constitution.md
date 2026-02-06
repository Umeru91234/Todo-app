<!--
  SYNC IMPACT REPORT
  ==================
  Version change: 0.0.0 → 1.0.0 (MAJOR - initial ratification)

  Modified principles: N/A (new document)

  Added sections:
  - Core Principles (5 principles)
  - Technology Standards
  - Security Requirements
  - Constraints
  - Quality Standards
  - Governance

  Removed sections: N/A

  Templates requiring updates:
  - .specify/templates/plan-template.md: ✅ Compatible (Constitution Check section exists)
  - .specify/templates/spec-template.md: ✅ Compatible (requirements structure aligns)
  - .specify/templates/tasks-template.md: ✅ Compatible (phase structure supports workflow)

  Follow-up TODOs: None
-->

# Todo Full-Stack Web Application Constitution

## Core Principles

### I. Correctness Over Assumptions

All system behavior MUST be explicitly documented and traceable to specifications.
No undocumented behavior is permitted in production code.

- Every feature MUST originate from a written specification
- Implementation MUST NOT deviate from spec without documented amendment
- Edge cases and error paths MUST be explicitly defined before implementation
- Assumptions MUST be surfaced and validated with stakeholders before coding

**Rationale**: Undocumented behavior creates technical debt and security vulnerabilities.
Explicit specifications enable verification, testing, and maintainability.

### II. Spec-Driven Development

All implementation MUST follow the workflow: spec → plan → tasks → implementation.
No manual coding is permitted outside this workflow.

- Features begin with `/sp.specify` to create specifications
- Plans are generated with `/sp.plan` to define architecture
- Tasks are broken down with `/sp.tasks` to enable incremental delivery
- Implementation is executed via `/sp.implement` through Claude Code
- All code changes MUST be traceable to a task in `tasks.md`

**Rationale**: Spec-driven development ensures reviewability, reproducibility,
and alignment between business requirements and technical implementation.

### III. Security-First Architecture

Authentication and authorization MUST be enforced at every system boundary.
Security is not optional and MUST NOT be deferred.

- All API endpoints MUST require valid JWT token authentication
- JWT verification MUST occur in FastAPI middleware or dependencies
- Users MUST only access or mutate their own resources (task ownership)
- Requests without valid authentication MUST return 401 Unauthorized
- ID spoofing via URL parameters MUST be prevented through token validation
- Secrets MUST never be hardcoded; environment variables are mandatory

**Rationale**: Security vulnerabilities in multi-user applications can expose
all user data. Defense-in-depth requires enforcement at every layer.

### IV. Separation of Concerns

Frontend, backend, authentication, and database layers MUST be clearly isolated.
Each layer has defined responsibilities and communication contracts.

- Frontend (Next.js): UI rendering, client state, API consumption
- Backend (FastAPI): Business logic, request handling, response formatting
- Authentication (Better Auth + JWT): Identity, sessions, token issuance
- Database (Neon PostgreSQL): Persistence, schema, data integrity
- Layers communicate through defined API contracts only
- No layer may directly access another's internal implementation

**Rationale**: Clear boundaries enable independent development, testing,
deployment, and scaling of each system component.

### V. Reproducibility

Any reviewer MUST be able to re-run and verify system behavior.
Environment configuration MUST be reproducible via environment variables.

- All dependencies MUST be explicitly versioned
- Environment configuration MUST use `.env` files with documented variables
- Database state MUST be reproducible via migrations
- Tests MUST be deterministic and independent
- Build and deployment processes MUST be documented and automated

**Rationale**: Reproducibility enables debugging, auditing, and onboarding.
Non-reproducible systems cannot be reliably maintained or secured.

## Technology Standards

| Layer          | Technology                    | Version/Notes              |
|----------------|-------------------------------|----------------------------|
| Frontend       | Next.js (App Router)          | 16+ required               |
| Backend        | Python FastAPI                | Latest stable              |
| ORM            | SQLModel                      | Pydantic-compatible        |
| Database       | Neon Serverless PostgreSQL    | Connection pooling enabled |
| Authentication | Better Auth                   | JWT tokens enabled         |
| API Style      | RESTful JSON APIs             | HTTP semantics enforced    |
| Spec Format    | Spec-Kit Plus                 | All templates required     |

### Required Environment Variables

```bash
# Frontend (.env.local)
NEXT_PUBLIC_API_URL=        # Backend API base URL
BETTER_AUTH_SECRET=         # Shared secret for JWT signing
BETTER_AUTH_URL=            # Better Auth service URL

# Backend (.env)
DATABASE_URL=               # Neon PostgreSQL connection string
JWT_SECRET=                 # Shared secret (MUST match BETTER_AUTH_SECRET)
ALLOWED_ORIGINS=            # CORS allowed origins
```

## Security Requirements

These requirements are NON-NEGOTIABLE for all implementations:

- **SR-001**: All API endpoints MUST require a valid JWT token
- **SR-002**: JWT verification MUST occur in FastAPI middleware or dependencies
- **SR-003**: Shared secret (`BETTER_AUTH_SECRET`/`JWT_SECRET`) MUST be
  consistent across frontend and backend services
- **SR-004**: Users MUST only access or mutate their own tasks
- **SR-005**: Requests without valid auth MUST return 401 Unauthorized
- **SR-006**: ID spoofing via URL parameters MUST be prevented by validating
  that the user ID from the JWT matches the requested resource owner
- **SR-007**: Passwords MUST never be stored in plain text
- **SR-008**: Secrets MUST never appear in source code or logs
- **SR-009**: HTTPS MUST be used in production environments

## Constraints

The following constraints define project boundaries:

- **C-001**: MUST implement all 5 Basic Level Todo features (CRUD + auth)
- **C-002**: MUST support multiple concurrent users
- **C-003**: MUST persist data across sessions (no in-memory-only storage)
- **C-004**: MUST work without shared frontend-backend session storage
  (stateless JWT authentication)
- **C-005**: MUST be deployable with environment-based configuration only
- **C-006**: MUST NOT contain hardcoded secrets or credentials
- **C-007**: All implementation MUST be generated via Claude Code (no manual coding)

## Quality Standards

### API Quality

- API responses MUST be predictable and schema-consistent
- Error responses MUST follow a consistent format with appropriate HTTP status codes
- All endpoints MUST be documented with request/response schemas

### Database Quality

- Database models MUST reflect real-world constraints (foreign keys, not null, unique)
- Schema changes MUST be managed through migrations
- Queries MUST be optimized for common access patterns

### Code Quality

- Code MUST be readable, minimal, and non-duplicative
- Functions MUST have single responsibilities
- Magic values MUST be replaced with named constants

### Operational Quality

- Logging MUST be structured and aid debugging
- Errors MUST be handled explicitly with meaningful messages
- Configuration MUST be externalized to environment variables

## Governance

### Amendment Process

1. Propose change via pull request modifying this constitution
2. Document rationale for change in PR description
3. Obtain approval from project stakeholders
4. Update version according to semantic versioning rules
5. Propagate changes to dependent templates and documentation

### Versioning Policy

- **MAJOR**: Backward-incompatible principle removals or redefinitions
- **MINOR**: New principles added or existing guidance materially expanded
- **PATCH**: Clarifications, wording improvements, typo fixes

### Compliance Review

- All PRs MUST verify compliance with this constitution
- Constitution Check in `plan-template.md` MUST pass before implementation
- Violations MUST be documented and justified in Complexity Tracking section
- Security requirements (SR-*) permit no exceptions without stakeholder approval

### Runtime Guidance

For development workflow guidance, see `CLAUDE.md` at repository root.
For feature-specific guidance, see specifications in `specs/<feature>/`.

**Version**: 1.0.0 | **Ratified**: 2026-02-04 | **Last Amended**: 2026-02-04
