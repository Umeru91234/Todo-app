# Tasks: Core Backend & Persistent Data Layer

**Input**: Design documents from `/specs/001-core-backend/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/openapi.yaml

**Tests**: Not explicitly requested in specification. Test tasks excluded.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: US1-US5 maps to User Stories from spec.md
- All paths relative to repository root

## Path Conventions

- **Backend**: `backend/app/` for application code
- **Tests**: `backend/tests/` for test files

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and Python/FastAPI structure

- [x] T001 Create backend directory structure per plan.md in backend/
- [x] T002 Create requirements.txt with FastAPI, SQLModel, asyncpg, uvicorn, python-dotenv, pydantic-settings in backend/requirements.txt
- [x] T003 [P] Create .env.example with DATABASE_URL, HOST, PORT, DEBUG, ALLOWED_ORIGINS in backend/.env.example
- [x] T004 [P] Create backend/app/__init__.py with package initialization
- [x] T005 Create environment configuration using pydantic-settings in backend/app/config.py

**Checkpoint**: Project structure ready for database and FastAPI setup

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Create FastAPI application entry point with CORS and lifespan in backend/app/main.py
- [x] T007 Create async database engine and session management in backend/app/database.py
- [x] T008 [P] Create TaskStatus enum in backend/app/models/__init__.py
- [x] T009 Create Task SQLModel entity per data-model.md in backend/app/models/task.py
- [x] T010 [P] Create TaskCreate schema in backend/app/schemas/task.py
- [x] T011 [P] Create TaskUpdate schema in backend/app/schemas/task.py
- [x] T012 [P] Create TaskResponse and TaskListResponse schemas in backend/app/schemas/task.py
- [x] T013 Create database session dependency in backend/app/api/deps.py
- [x] T014 Create API router structure in backend/app/api/__init__.py
- [x] T015 Create routes package initialization in backend/app/api/routes/__init__.py
- [x] T016 Create services package initialization in backend/app/services/__init__.py

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Create a Todo Task (Priority: P1) MVP

**Goal**: Users can create new todo tasks with title and optional description

**Independent Test**: POST /api/users/{user_id}/tasks returns 201 with created task

**Acceptance Criteria**:
- Task created with unique UUID, status "pending", creation timestamp
- Validation error on missing title
- Task associated with user_id from URL

### Implementation for User Story 1

- [x] T017 [US1] Implement create_task service function in backend/app/services/task_service.py
- [x] T018 [US1] Implement POST /api/users/{user_id}/tasks endpoint in backend/app/api/routes/tasks.py
- [x] T019 [US1] Register tasks router in main.py application

**Checkpoint**: User Story 1 complete - can create tasks via API

---

## Phase 4: User Story 2 - List My Todo Tasks (Priority: P1) MVP

**Goal**: Users can retrieve all their todo tasks

**Independent Test**: GET /api/users/{user_id}/tasks returns list of user's tasks

**Acceptance Criteria**:
- Returns only tasks belonging to user_id
- Empty list (not error) when no tasks exist
- Tasks ordered by created_at descending

### Implementation for User Story 2

- [x] T020 [US2] Implement list_tasks service function in backend/app/services/task_service.py
- [x] T021 [US2] Implement GET /api/users/{user_id}/tasks endpoint in backend/app/api/routes/tasks.py

**Checkpoint**: User Stories 1 & 2 complete - MVP achieved (create + list)

---

## Phase 5: User Story 3 - Update a Todo Task (Priority: P2)

**Goal**: Users can update task title, description, and status

**Independent Test**: PUT /api/users/{user_id}/tasks/{task_id} updates and returns task

**Acceptance Criteria**:
- Updates only provided fields
- Sets completed_at when status changes to "completed"
- Clears completed_at when status changes to "pending"
- Returns 404 for non-existent or other user's tasks

### Implementation for User Story 3

- [x] T022 [US3] Implement get_task_by_id helper in backend/app/services/task_service.py
- [x] T023 [US3] Implement update_task service function in backend/app/services/task_service.py
- [x] T024 [US3] Implement PUT /api/users/{user_id}/tasks/{task_id} endpoint in backend/app/api/routes/tasks.py

**Checkpoint**: User Story 3 complete - can update tasks

---

## Phase 6: User Story 4 - Delete a Todo Task (Priority: P2)

**Goal**: Users can permanently delete their tasks

**Independent Test**: DELETE /api/users/{user_id}/tasks/{task_id} returns 204

**Acceptance Criteria**:
- Task permanently removed from database
- Returns 404 for non-existent or other user's tasks
- Deleted task no longer appears in list

### Implementation for User Story 4

- [x] T025 [US4] Implement delete_task service function in backend/app/services/task_service.py
- [x] T026 [US4] Implement DELETE /api/users/{user_id}/tasks/{task_id} endpoint in backend/app/api/routes/tasks.py

**Checkpoint**: User Story 4 complete - full CRUD minus single-get

---

## Phase 7: User Story 5 - Get a Single Todo Task (Priority: P3)

**Goal**: Users can retrieve a specific task by ID

**Independent Test**: GET /api/users/{user_id}/tasks/{task_id} returns task details

**Acceptance Criteria**:
- Returns full task details
- Returns 404 for non-existent or other user's tasks

### Implementation for User Story 5

- [x] T027 [US5] Implement GET /api/users/{user_id}/tasks/{task_id} endpoint in backend/app/api/routes/tasks.py

**Checkpoint**: All user stories complete - full CRUD API functional

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T028 Add consistent error response handler in backend/app/main.py
- [x] T029 [P] Verify Swagger documentation at /docs reflects all endpoints
- [x] T030 [P] Create backend/README.md with setup instructions
- [x] T031 Run quickstart.md validation - verify all setup steps work
- [x] T032 [P] Create backend/tests/__init__.py and backend/tests/conftest.py for future tests

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - start immediately
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational completion
  - US1 & US2 together form MVP
  - US3, US4, US5 can proceed after MVP
- **Polish (Phase 8)**: Depends on all user stories complete

### User Story Dependencies

| Story | Depends On | Can Parallel With |
|-------|------------|-------------------|
| US1 (Create) | Foundational | None (first) |
| US2 (List) | US1 (shares service file) | None |
| US3 (Update) | US2 (uses get helper) | US4, US5 |
| US4 (Delete) | US2 (shares service file) | US3, US5 |
| US5 (Get Single) | US3 (endpoint file exists) | US3, US4 |

### Within Each User Story

1. Service function implementation
2. Endpoint implementation
3. Router registration (US1 only)

### Parallel Opportunities

**Phase 1 (Setup)**:
```
T003, T004 can run in parallel (different files)
```

**Phase 2 (Foundational)**:
```
T008, T010, T011, T012 can run in parallel (different files/sections)
```

**Phase 8 (Polish)**:
```
T029, T030, T032 can run in parallel (independent tasks)
```

---

## Parallel Example: Foundational Phase

```bash
# These tasks can be launched together:
Task T008: "Create TaskStatus enum in backend/app/models/__init__.py"
Task T010: "Create TaskCreate schema in backend/app/schemas/task.py"
Task T011: "Create TaskUpdate schema in backend/app/schemas/task.py"
Task T012: "Create TaskResponse and TaskListResponse schemas in backend/app/schemas/task.py"
```

---

## Implementation Strategy

### MVP First (User Stories 1 & 2)

1. Complete Phase 1: Setup (T001-T005)
2. Complete Phase 2: Foundational (T006-T016)
3. Complete Phase 3: User Story 1 - Create (T017-T019)
4. Complete Phase 4: User Story 2 - List (T020-T021)
5. **STOP and VALIDATE**: Test create + list via Swagger
6. Deploy/demo MVP

### Full CRUD Delivery

1. Complete MVP (Steps 1-5 above)
2. Add User Story 3 - Update (T022-T024)
3. Add User Story 4 - Delete (T025-T026)
4. Add User Story 5 - Get Single (T027)
5. Complete Polish phase (T028-T032)

### Sequential Single-Developer Flow

```
T001 → T002 → T003,T004 → T005 → T006 → T007 → T008-T012 → T013-T016 →
T017 → T018 → T019 → T020 → T021 → [MVP CHECKPOINT] →
T022 → T023 → T024 → T025 → T026 → T027 → T028-T032
```

---

## Task Summary

| Phase | Tasks | Parallel | Description |
|-------|-------|----------|-------------|
| 1. Setup | T001-T005 | 2 | Project structure |
| 2. Foundational | T006-T016 | 5 | Database, models, schemas |
| 3. US1 Create | T017-T019 | 0 | POST endpoint |
| 4. US2 List | T020-T021 | 0 | GET list endpoint |
| 5. US3 Update | T022-T024 | 0 | PUT endpoint |
| 6. US4 Delete | T025-T026 | 0 | DELETE endpoint |
| 7. US5 Get | T027 | 0 | GET single endpoint |
| 8. Polish | T028-T032 | 3 | Documentation, validation |

**Total Tasks**: 32
**Completed Tasks**: 32
**MVP Tasks (T001-T021)**: All complete

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [USn] label maps task to specific user story
- MVP = User Stories 1 + 2 (create + list)
- All endpoints return 404 for other users' tasks (user isolation)
- Commit after each task or logical group
- Test via Swagger UI at http://localhost:8000/docs
