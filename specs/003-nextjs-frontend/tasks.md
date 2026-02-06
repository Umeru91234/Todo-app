# Tasks: Frontend Web Application

**Input**: Design documents from `/specs/003-nextjs-frontend/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/components.md, quickstart.md

**Tests**: Not explicitly requested in specification. Test tasks excluded.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: US1-US8 maps to User Stories from spec.md
- All paths relative to repository root

## Path Conventions

- **Frontend**: `frontend/` for Next.js application code

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and Next.js structure

- [x] T001 Initialize Next.js project with TypeScript ,Tailwind css, Eslint,app router,src-dir in frontend/
- [x] T002 Install Better Auth and pg packages in frontend/
- [x] T003 [P] Create .env.local with BETTER_AUTH_SECRET, DATABASE_URL, NEXT_PUBLIC_API_URL in frontend/.env.local
- [x] T004 [P] Create .env.example template in frontend/.env.example
- [x] T005 [P] Create TypeScript types for Task entity in frontend/types/task.ts
- [x] T006 Configure next.config.ts for environment variables

**Checkpoint**: Project structure ready for Better Auth and component development

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before user stories

**CRITICAL**: No user story work can begin until this phase is complete

### Better Auth Configuration

- [x] T007 Create Better Auth server configuration in frontend/lib/auth.ts
- [x] T008 Create Better Auth client instance in frontend/lib/auth-client.ts
- [x] T009 Create auth API catch-all route in frontend/app/api/auth/[...all]/route.ts

### API Client

- [x] T010 Create authenticated API client in frontend/lib/api-client.ts
- [x] T011 Implement 401 error handling (redirect to login) in api-client.ts

### UI Primitives

- [x] T012 [P] Create Button component in frontend/components/ui/button.tsx
- [x] T013 [P] Create Input component in frontend/components/ui/input.tsx
- [x] T014 [P] Create Card component in frontend/components/ui/card.tsx
- [x] T015 [P] Create LoadingSpinner component in frontend/components/ui/loading-spinner.tsx

### Layouts

- [x] T016 Create root layout in frontend/app/layout.tsx
- [x] T017 Create auth route group layout in frontend/app/(auth)/layout.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - User Registration (Priority: P1)

**Goal**: New users can create accounts via signup form

**Independent Test**: Submit signup form with valid data, verify account creation

**Acceptance Criteria**:
- Account created with valid email/password
- Auto-redirect to dashboard after registration
- Error shown for duplicate email or weak password

### Implementation for User Story 1

- [x] T018 [US1] Create SignupForm component in frontend/components/auth/signup-form.tsx
- [x] T019 [US1] Create signup page in frontend/app/(auth)/signup/page.tsx
- [x] T020 [US1] Add form validation (email format, min 8 char password)
- [x] T021 [US1] Handle registration errors and success redirect

**Checkpoint**: User Story 1 complete - users can register

---

## Phase 4: User Story 2 - User Login (Priority: P1)

**Goal**: Existing users can log in and access dashboard

**Independent Test**: Log in with valid credentials, verify redirect to dashboard

**Acceptance Criteria**:
- Successful login with correct credentials
- Redirect to dashboard after login
- Error message for invalid credentials

### Implementation for User Story 2

- [x] T022 [US2] Create LoginForm component in frontend/components/auth/login-form.tsx
- [x] T023 [US2] Create login page in frontend/app/(auth)/login/page.tsx
- [x] T024 [US2] Handle login errors and success redirect
- [x] T025 [US2] Create landing page with redirect logic in frontend/app/page.tsx

**Checkpoint**: User Stories 1 & 2 complete - users can register and login

---

## Phase 5: User Story 3 - View Task List (Priority: P1)

**Goal**: Authenticated users see their task list

**Independent Test**: Log in and verify task list displays (empty or with tasks)

**Acceptance Criteria**:
- Dashboard shows all user's tasks
- Empty state shown when no tasks
- Loading indicator while fetching

### Implementation for User Story 3

- [x] T026 [US3] Create middleware for route protection in frontend/middleware.ts
- [x] T027 [US3] Create protected dashboard layout in frontend/app/(dashboard)/layout.tsx
- [x] T028 [US3] Create EmptyState component in frontend/components/tasks/empty-state.tsx
- [x] T029 [US3] Create TaskList component in frontend/components/tasks/task-list.tsx
- [x] T030 [US3] Create dashboard page with task list in frontend/app/(dashboard)/dashboard/page.tsx

**Checkpoint**: User Story 3 complete - users can view their tasks

---

## Phase 6: User Story 4 - Create New Task (Priority: P1)

**Goal**: Users can create new tasks via form

**Independent Test**: Create a task and verify it appears in the list

**Acceptance Criteria**:
- Task created with title and optional description
- Task appears in list immediately
- Validation error shown for empty title

### Implementation for User Story 4

- [x] T031 [US4] Create TaskForm component in frontend/components/tasks/task-form.tsx
- [x] T032 [US4] Integrate TaskForm into dashboard page
- [x] T033 [US4] Handle task creation success and errors

**Checkpoint**: User Story 4 complete - users can create tasks (MVP with US1-4)

---

## Phase 7: User Story 5 - Mark Task Complete (Priority: P1)

**Goal**: Users can toggle task completion status

**Independent Test**: Mark task complete, verify status changes and persists

**Acceptance Criteria**:
- Status changes immediately (optimistic UI)
- Visual distinction for completed tasks
- Persists across page refresh

### Implementation for User Story 5

- [x] T034 [US5] Create TaskItem component in frontend/components/tasks/task-item.tsx
- [x] T035 [US5] Implement toggle completion handler in task-item.tsx
- [x] T036 [US5] Add visual styling for completed tasks (strikethrough, gray)
- [x] T037 [US5] Integrate TaskItem into TaskList

**Checkpoint**: User Story 5 complete - users can complete tasks

---

## Phase 8: User Story 6 - Edit Task (Priority: P2)

**Goal**: Users can edit task title and description

**Independent Test**: Edit a task and verify changes persist

**Acceptance Criteria**:
- Inline editing mode
- Save changes via API
- Cancel discards changes

### Implementation for User Story 6

- [x] T038 [US6] Add edit mode state to TaskItem component
- [x] T039 [US6] Implement edit handler with API call in task-item.tsx
- [x] T040 [US6] Add save and cancel buttons in edit mode

**Checkpoint**: User Story 6 complete - users can edit tasks

---

## Phase 9: User Story 7 - Delete Task (Priority: P2)

**Goal**: Users can delete tasks with confirmation

**Independent Test**: Delete a task and verify removal

**Acceptance Criteria**:
- Confirmation prompt before deletion
- Task removed from list after confirmation
- Deletion persists

### Implementation for User Story 7

- [x] T041 [US7] Add delete handler with confirmation to TaskItem
- [x] T042 [US7] Implement delete API call and state update

**Checkpoint**: User Story 7 complete - users can delete tasks

---

## Phase 10: User Story 8 - User Logout (Priority: P2)

**Goal**: Users can log out and clear their session

**Independent Test**: Log out and verify redirect to login

**Acceptance Criteria**:
- Logout button visible when authenticated
- Session cleared on logout
- Redirect to login page

### Implementation for User Story 8

- [x] T043 [US8] Create LogoutButton component in frontend/components/auth/logout-button.tsx
- [x] T044 [US8] Add LogoutButton to dashboard layout

**Checkpoint**: User Story 8 complete - full auth lifecycle

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T045 [P] Add loading states to all async operations
- [ ] T046 [P] Add error message display for API failures
- [ ] T047 [P] Verify mobile responsiveness across all pages
- [ ] T048 Add success feedback for task operations (toasts or messages)
- [ ] T049 [P] Update frontend README.md with setup instructions
- [ ] T050 Run quickstart.md validation - verify full flow works

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - start immediately
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS all user stories
- **User Stories (Phase 3-10)**: All depend on Foundational completion
  - US1-2 (Auth) should complete first
  - US3-5 form MVP core
  - US6-8 are enhancements
- **Polish (Phase 11)**: Depends on all user stories complete

### User Story Dependencies

| Story | Depends On | Can Parallel With |
|-------|------------|-------------------|
| US1 (Signup) | Foundational | US2 |
| US2 (Login) | Foundational | US1 |
| US3 (View Tasks) | US2 | None |
| US4 (Create Task) | US3 | None |
| US5 (Complete Task) | US4 | US6, US7 |
| US6 (Edit Task) | US4 | US5, US7 |
| US7 (Delete Task) | US4 | US5, US6 |
| US8 (Logout) | US2 | US3-7 |

### Within Each User Story

1. Component creation (can be parallel if different files)
2. Page integration
3. Error handling
4. Visual polish

### Parallel Opportunities

**Phase 1 (Setup)**:
```
T003, T004, T005 can run in parallel (different files)
```

**Phase 2 (Foundational - UI Components)**:
```
T012, T013, T014, T015 can run in parallel (independent components)
```

**Phase 11 (Polish)**:
```
T045, T046, T047, T049 can run in parallel (independent improvements)
```

---

## Implementation Strategy

### MVP First (User Stories 1-4)

1. Complete Phase 1: Setup (T001-T006)
2. Complete Phase 2: Foundational (T007-T017)
3. Complete Phase 3: User Story 1 - Signup (T018-T021)
4. Complete Phase 4: User Story 2 - Login (T022-T025)
5. Complete Phase 5: User Story 3 - View Tasks (T026-T030)
6. Complete Phase 6: User Story 4 - Create Task (T031-T033)
7. **STOP and VALIDATE**: Test registration → login → view → create flow
8. Deploy/demo MVP

### Full Feature Delivery

1. Complete MVP (Steps 1-7 above)
2. Add User Story 5 - Complete Tasks (T034-T037)
3. Add User Story 6 - Edit Tasks (T038-T040)
4. Add User Story 7 - Delete Tasks (T041-T042)
5. Add User Story 8 - Logout (T043-T044)
6. Complete Polish phase (T045-T050)

---

## Task Summary

| Phase | Tasks | Parallel | Description |
|-------|-------|----------|-------------|
| 1. Setup | T001-T006 | 3 | Project initialization |
| 2. Foundational | T007-T017 | 4 | Better Auth, API client, UI primitives |
| 3. US1 Signup | T018-T021 | 0 | Registration flow |
| 4. US2 Login | T022-T025 | 0 | Login flow |
| 5. US3 View | T026-T030 | 0 | Task list display |
| 6. US4 Create | T031-T033 | 0 | Task creation |
| 7. US5 Complete | T034-T037 | 0 | Task completion |
| 8. US6 Edit | T038-T040 | 0 | Task editing |
| 9. US7 Delete | T041-T042 | 0 | Task deletion |
| 10. US8 Logout | T043-T044 | 0 | Logout functionality |
| 11. Polish | T045-T050 | 4 | UX improvements |

**Total Tasks**: 50
**MVP Tasks (T001-T033)**: 33
**Parallel Opportunities**: 11 tasks across phases

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [USn] label maps task to specific user story
- MVP = User Stories 1-4 (signup + login + view + create)
- Better Auth handles password hashing and session management automatically
- Test via browser at http://localhost:3000
- Backend must be running at http://localhost:8000
