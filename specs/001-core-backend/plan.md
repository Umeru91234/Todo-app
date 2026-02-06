# Implementation Plan: Core Backend & Persistent Data Layer

**Branch**: `001-core-backend` | **Date**: 2026-02-05 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-core-backend/spec.md`

## Summary

Build a FastAPI backend service with SQLModel ORM connected to Neon Serverless PostgreSQL. The backend provides RESTful CRUD APIs for Todo tasks with user-scoped data isolation via URL parameters. This phase establishes the foundational data layer without JWT authentication (handled in separate feature).

## Technical Context

**Language/Version**: Python 3.11+
**Primary Dependencies**: FastAPI 0.109+, SQLModel 0.0.14+, asyncpg, python-dotenv, uvicorn
**Storage**: Neon Serverless PostgreSQL (connection pooling enabled)
**Testing**: pytest, pytest-asyncio, httpx (for async test client)
**Target Platform**: Linux server / Docker container
**Project Type**: Web backend (API server)
**Performance Goals**: <2s response time for CRUD operations, 50 concurrent users
**Constraints**: Stateless API, environment-based configuration, no hardcoded secrets
**Scale/Scope**: Single backend service, 5 CRUD endpoints, 1 data model

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Correctness Over Assumptions | ✅ PASS | All behavior defined in spec.md |
| II. Spec-Driven Development | ✅ PASS | Following /sp.specify → /sp.plan → /sp.tasks workflow |
| III. Security-First Architecture | ⚠️ DEFERRED | JWT auth is separate feature; URL-based user_id is documented assumption |
| IV. Separation of Concerns | ✅ PASS | Backend layer isolated; clear API contracts |
| V. Reproducibility | ✅ PASS | Environment variables, versioned deps, migrations |

| Security Requirement | Status | Notes |
|---------------------|--------|-------|
| SR-001: JWT required | ⚠️ DEFERRED | Separate feature (002-auth) |
| SR-004: User data isolation | ✅ ENFORCED | All queries filter by user_id |
| SR-006: Secrets not hardcoded | ✅ ENFORCED | DATABASE_URL from .env |

| Constraint | Status | Notes |
|------------|--------|-------|
| C-003: Persistent storage | ✅ ENFORCED | Neon PostgreSQL |
| C-005: Environment config | ✅ ENFORCED | .env file pattern |
| C-006: No hardcoded secrets | ✅ ENFORCED | All via environment variables |
| C-007: Claude Code generated | ✅ ENFORCED | /sp.implement workflow |

**Gate Result**: PASS (Security deferred items documented in spec as assumptions)

## Project Structure

### Documentation (this feature)

```text
specs/001-core-backend/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (OpenAPI spec)
│   └── openapi.yaml
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI application entry point
│   ├── config.py            # Environment configuration
│   ├── database.py          # Database connection and session
│   ├── models/
│   │   ├── __init__.py
│   │   └── task.py          # SQLModel Task model
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── task.py          # Pydantic request/response schemas
│   ├── api/
│   │   ├── __init__.py
│   │   ├── deps.py          # Dependency injection
│   │   └── routes/
│   │       ├── __init__.py
│   │       └── tasks.py     # Task CRUD endpoints
│   └── services/
│       ├── __init__.py
│       └── task_service.py  # Business logic layer
├── tests/
│   ├── __init__.py
│   ├── conftest.py          # Test fixtures
│   ├── test_tasks.py        # API endpoint tests
│   └── test_models.py       # Model tests
├── requirements.txt
├── .env.example
└── README.md
```

**Structure Decision**: Web backend single-service pattern. Flat app structure with clear separation: models (SQLModel), schemas (Pydantic), api/routes (endpoints), services (business logic).

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |

No constitution violations. Design follows standard FastAPI patterns.

---

## Phase 0: Research Summary

See [research.md](./research.md) for detailed findings.

### Key Decisions

1. **Database Driver**: Use `asyncpg` with SQLModel for async PostgreSQL connections
2. **Connection Pooling**: Rely on Neon's built-in connection pooling; use single engine instance
3. **ID Generation**: UUID v4 for task IDs (not auto-increment) for distribution-readiness
4. **Timestamps**: Server-generated UTC timestamps using `datetime.utcnow()`
5. **Status Field**: String enum ("pending", "completed") not boolean for extensibility

---

## Phase 1: Design Artifacts

### Data Model

See [data-model.md](./data-model.md) for complete entity definitions.

**Task Entity**:
- `id`: UUID (primary key, auto-generated)
- `user_id`: UUID (foreign key reference, indexed)
- `title`: String (max 255 chars, required)
- `description`: Text (optional)
- `status`: String enum ("pending", "completed")
- `created_at`: DateTime (auto-generated)
- `completed_at`: DateTime (nullable, set when status="completed")

### API Contracts

See [contracts/openapi.yaml](./contracts/openapi.yaml) for OpenAPI 3.0 specification.

| Method | Endpoint | Description | FR Reference |
|--------|----------|-------------|--------------|
| GET | `/api/users/{user_id}/tasks` | List all tasks for user | FR-004 |
| POST | `/api/users/{user_id}/tasks` | Create new task | FR-001, FR-002, FR-003 |
| GET | `/api/users/{user_id}/tasks/{task_id}` | Get single task | FR-005 |
| PUT | `/api/users/{user_id}/tasks/{task_id}` | Update task | FR-006, FR-007 |
| DELETE | `/api/users/{user_id}/tasks/{task_id}` | Delete task | FR-008 |

### Quickstart

See [quickstart.md](./quickstart.md) for setup instructions.

---

## Implementation Phases

### Phase 1: Project Setup
1. Initialize Python project structure
2. Create requirements.txt with dependencies
3. Configure environment variables (.env.example)
4. Set up FastAPI application skeleton

### Phase 2: Database Layer
1. Configure Neon PostgreSQL connection
2. Create SQLModel Task model
3. Implement database session management
4. Create initial migration

### Phase 3: API Endpoints
1. Implement POST /api/users/{user_id}/tasks (Create)
2. Implement GET /api/users/{user_id}/tasks (List)
3. Implement GET /api/users/{user_id}/tasks/{task_id} (Read)
4. Implement PUT /api/users/{user_id}/tasks/{task_id} (Update)
5. Implement DELETE /api/users/{user_id}/tasks/{task_id} (Delete)

### Phase 4: Validation & Error Handling
1. Add request validation schemas
2. Implement consistent error responses
3. Add user_id ownership validation

### Phase 5: Testing & Documentation
1. Write API endpoint tests
2. Verify Swagger documentation
3. Test data persistence

---

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Neon connection issues | Low | High | Implement connection retry logic |
| UUID collision | Very Low | Medium | Use UUID v4 with sufficient entropy |
| Concurrent update conflicts | Low | Medium | Last-write-wins acceptable for MVP |

## Next Steps

Run `/sp.tasks` to generate the detailed task breakdown for implementation.
