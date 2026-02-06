# Tasks: Authentication & Secure API Access

**Input**: Design documents from `/specs/002-jwt-auth/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/auth-api.yaml, quickstart.md

**Tests**: Not explicitly requested in specification. Test tasks excluded.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: US1-US5 maps to User Stories from spec.md
- All paths relative to repository root

## Path Conventions

- **Backend**: `backend/app/` for Python FastAPI code
- **Frontend**: `frontend/` for Next.js application

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and shared configuration

- [ ] T001 Add python-jose[cryptography] to backend/requirements.txt
- [ ] T002 [P] Add JWT_SECRET to backend/.env and backend/.env.example
- [ ] T003 [P] Create backend/app/auth/__init__.py package initialization
- [ ] T004 Initialize Next.js frontend project in frontend/ directory
- [ ] T005 Install Better Auth dependencies (better-auth, pg) in frontend/
- [ ] T006 [P] Create frontend/.env.local with BETTER_AUTH_SECRET, DATABASE_URL, NEXT_PUBLIC_API_URL

**Checkpoint**: Project structure ready for authentication implementation

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core auth infrastructure that MUST be complete before user stories

**CRITICAL**: No user story work can begin until this phase is complete

### Backend Auth Infrastructure

- [ ] T007 Create JWT verification module in backend/app/auth/jwt.py
- [ ] T008 Create auth dependencies (get_current_user) in backend/app/auth/dependencies.py
- [ ] T009 Update backend/app/config.py to include jwt_secret setting

### Frontend Auth Infrastructure

- [ ] T010 Create Better Auth server configuration in frontend/lib/auth.ts
- [ ] T011 Create Better Auth client helpers in frontend/lib/auth-client.ts
- [ ] T012 Create auth API catch-all route in frontend/app/api/auth/[...all]/route.ts
- [ ] T013 Create API client with auth headers in frontend/lib/api-client.ts

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - User Registration (Priority: P1)

**Goal**: New users can create accounts with email and password

**Independent Test**: Submit registration form, verify account creation and auto-login

**Acceptance Criteria**:
- Account created with valid email/password
- Auto-login after successful registration
- Error shown for duplicate email
- Validation error for weak password (<8 chars)

### Implementation for User Story 1

- [ ] T014 [US1] Create signup page in frontend/app/(auth)/signup/page.tsx
- [ ] T015 [US1] Create SignupForm component in frontend/components/auth/signup-form.tsx
- [ ] T016 [US1] Add form validation (email format, password min 8 chars)
- [ ] T017 [US1] Handle registration errors (duplicate email, validation)

**Checkpoint**: User Story 1 complete - users can register

---

## Phase 4: User Story 2 - User Login (Priority: P1)

**Goal**: Registered users can log in and receive authentication tokens

**Independent Test**: Log in with valid credentials, verify access to protected pages

**Acceptance Criteria**:
- Successful login with correct credentials
- JWT token issued and stored
- Error message for invalid credentials
- Redirect to dashboard after login

### Implementation for User Story 2

- [ ] T018 [US2] Create login page in frontend/app/(auth)/login/page.tsx
- [ ] T019 [US2] Create LoginForm component in frontend/components/auth/login-form.tsx
- [ ] T020 [US2] Handle login errors (invalid credentials)
- [ ] T021 [US2] Implement redirect to dashboard after successful login

**Checkpoint**: User Stories 1 & 2 complete - users can register and login

---

## Phase 5: User Story 3 - Secure API Requests (Priority: P1)

**Goal**: API requests automatically include auth tokens and backend verifies them

**Independent Test**: Make API request with/without token, verify appropriate responses

**Acceptance Criteria**:
- Token automatically included in API requests
- Backend verifies token signature
- 401 returned for missing/invalid tokens
- User identity extracted from token

### Implementation for User Story 3

- [ ] T022 [US3] Update backend task routes to require authentication in backend/app/api/routes/tasks.py
- [ ] T023 [US3] Implement user_id validation (JWT user_id must match URL user_id)
- [ ] T024 [US3] Update API client to include Bearer token in frontend/lib/api-client.ts
- [ ] T025 [US3] Handle 401 responses in frontend (redirect to login)

**Checkpoint**: User Story 3 complete - API requests are secured

---

## Phase 6: User Story 4 - User Logout (Priority: P2)

**Goal**: Users can log out and invalidate their session

**Independent Test**: Log out and verify inability to access protected resources

**Acceptance Criteria**:
- Session terminated on logout
- Redirect to login page
- Old tokens rejected after logout

### Implementation for User Story 4

- [ ] T026 [US4] Create LogoutButton component in frontend/components/auth/logout-button.tsx
- [ ] T027 [US4] Implement logout functionality (clear session, redirect)
- [ ] T028 [US4] Add logout button to dashboard layout

**Checkpoint**: User Story 4 complete - users can log out

---

## Phase 7: User Story 5 - Protected Task Operations (Priority: P1)

**Goal**: Task operations are protected and user-scoped

**Independent Test**: Attempt to access another user's tasks, verify denial

**Acceptance Criteria**:
- Tasks automatically associated with authenticated user
- Users only see their own tasks
- 404 returned when accessing other users' tasks

### Implementation for User Story 5

- [ ] T029 [US5] Create protected dashboard layout in frontend/app/dashboard/layout.tsx
- [ ] T030 [US5] Create dashboard page with task list in frontend/app/dashboard/page.tsx
- [ ] T031 [US5] Create middleware for route protection in frontend/middleware.ts
- [ ] T032 [US5] Integrate task CRUD operations with authenticated API client

**Checkpoint**: User Story 5 complete - task operations are protected

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T033 [P] Create auth layout wrapper in frontend/app/(auth)/layout.tsx
- [ ] T034 [P] Add loading states to auth forms
- [ ] T035 [P] Create shared UI components (Button, Input, Card) in frontend/components/ui/
- [ ] T036 Verify all auth error messages are user-friendly
- [ ] T037 [P] Update backend CORS to allow frontend origin
- [ ] T038 Run quickstart.md validation - verify full auth flow works

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - start immediately
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational completion
  - US1 (Register) and US2 (Login) should complete first
  - US3 (Secure API) depends on US2 (needs token from login)
  - US4 (Logout) depends on US2
  - US5 (Protected Tasks) depends on US3
- **Polish (Phase 8)**: Depends on all user stories complete

### User Story Dependencies

| Story | Depends On | Can Parallel With |
|-------|------------|-------------------|
| US1 (Register) | Foundational | US2 |
| US2 (Login) | Foundational | US1 |
| US3 (Secure API) | US2 | None |
| US4 (Logout) | US2 | US3, US5 |
| US5 (Protected Tasks) | US3 | US4 |

### Within Each User Story

1. Backend changes first (if any)
2. Frontend pages/components
3. Integration and error handling

### Parallel Opportunities

**Phase 1 (Setup)**:
```
T002, T003, T006 can run in parallel (different files)
```

**Phase 2 (Foundational)**:
```
Backend tasks (T007-T009) can run in parallel
Frontend tasks (T010-T013) can run in parallel
But frontend depends on backend being testable
```

**Phase 8 (Polish)**:
```
T033, T034, T035, T037 can run in parallel (independent tasks)
```

---

## Parallel Example: Foundational Phase

```bash
# Backend tasks can be launched together:
Task T007: "Create JWT verification module in backend/app/auth/jwt.py"
Task T008: "Create auth dependencies in backend/app/auth/dependencies.py"
Task T009: "Update backend/app/config.py to include jwt_secret setting"

# Frontend tasks can be launched together (after backend):
Task T010: "Create Better Auth server configuration in frontend/lib/auth.ts"
Task T011: "Create Better Auth client helpers in frontend/lib/auth-client.ts"
Task T012: "Create auth API catch-all route in frontend/app/api/auth/[...all]/route.ts"
```

---

## Implementation Strategy

### MVP First (User Stories 1, 2, 3)

1. Complete Phase 1: Setup (T001-T006)
2. Complete Phase 2: Foundational (T007-T013)
3. Complete Phase 3: User Story 1 - Register (T014-T017)
4. Complete Phase 4: User Story 2 - Login (T018-T021)
5. Complete Phase 5: User Story 3 - Secure API (T022-T025)
6. **STOP and VALIDATE**: Test registration, login, and secured API calls
7. Deploy/demo MVP

### Full Auth Delivery

1. Complete MVP (Steps 1-6 above)
2. Add User Story 4 - Logout (T026-T028)
3. Add User Story 5 - Protected Tasks (T029-T032)
4. Complete Polish phase (T033-T038)

### Sequential Single-Developer Flow

```
T001 → T002-T003 → T004 → T005 → T006 →
T007-T009 → T010-T013 →
T014-T017 → T018-T021 → T022-T025 → [MVP CHECKPOINT] →
T026-T028 → T029-T032 → T033-T038
```

---

## Task Summary

| Phase | Tasks | Parallel | Description |
|-------|-------|----------|-------------|
| 1. Setup | T001-T006 | 3 | Project initialization |
| 2. Foundational | T007-T013 | 6 | Auth infrastructure |
| 3. US1 Register | T014-T017 | 0 | Registration flow |
| 4. US2 Login | T018-T021 | 0 | Login flow |
| 5. US3 Secure API | T022-T025 | 0 | API security |
| 6. US4 Logout | T026-T028 | 0 | Logout flow |
| 7. US5 Protected | T029-T032 | 0 | Protected routes |
| 8. Polish | T033-T038 | 4 | UI polish, validation |

**Total Tasks**: 38
**MVP Tasks (T001-T025)**: 25
**Parallel Opportunities**: 13 tasks across phases

---

## Security Checklist

Before marking complete, verify:

- [ ] JWT_SECRET and BETTER_AUTH_SECRET are identical
- [ ] No secrets in source code (only in .env files)
- [ ] All task endpoints require valid JWT
- [ ] User can only access their own tasks (user_id validation)
- [ ] 401 returned for missing/invalid tokens
- [ ] 404 returned when accessing other users' data (not 403)
- [ ] Passwords never stored in plain text
- [ ] CORS configured correctly for frontend origin

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [USn] label maps task to specific user story
- MVP = User Stories 1, 2, 3 (register + login + secure API)
- Backend auth must work before frontend integration
- Test via Swagger UI at http://localhost:8000/docs with Bearer token
- Frontend dev server at http://localhost:3000
