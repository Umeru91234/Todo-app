# Data Model: Frontend Web Application

**Feature**: 003-nextjs-frontend
**Date**: 2026-02-05
**Status**: Complete

## TypeScript Type Definitions

### Task Entity (from Backend API)

```typescript
/**
 * Task entity matching backend response structure.
 */
export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: "pending" | "completed";
  created_at: string;
  completed_at: string | null;
}

/**
 * Task list response from backend.
 */
export interface TaskListResponse {
  tasks: Task[];
  count: number;
}

/**
 * Task creation payload.
 */
export interface TaskCreateInput {
  title: string;
  description?: string;
}

/**
 * Task update payload.
 */
export interface TaskUpdateInput {
  title?: string;
  description?: string;
  status?: "pending" | "completed";
}
```

---

### Authentication Types

```typescript
/**
 * User information from Better Auth session.
 */
export interface User {
  id: string;
  email: string;
  name: string;
  emailVerified: boolean;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Session information from Better Auth.
 */
export interface Session {
  id: string;
  userId: string;
  token: string;
  expiresAt: string;
}

/**
 * Auth session response.
 */
export interface AuthSession {
  user: User;
  session: Session;
}

/**
 * Login credentials input.
 */
export interface LoginInput {
  email: string;
  password: string;
}

/**
 * Signup credentials input.
 */
export interface SignupInput {
  email: string;
  password: string;
  name: string;
}
```

---

### UI State Types

```typescript
/**
 * Loading state for async operations.
 */
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

/**
 * Task list component state.
 */
export interface TaskListState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

/**
 * Form field error state.
 */
export interface FormErrors {
  [field: string]: string;
}

/**
 * Form submission state.
 */
export interface FormState {
  isSubmitting: boolean;
  errors: FormErrors;
  success: boolean;
}
```

---

### Component Props

```typescript
/**
 * Props for TaskItem component.
 */
export interface TaskItemProps {
  task: Task;
  onUpdate: (id: string, updates: TaskUpdateInput) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onToggleComplete: (id: string) => Promise<void>;
}

/**
 * Props for TaskForm component.
 */
export interface TaskFormProps {
  onSubmit: (task: TaskCreateInput) => Promise<void>;
  onCancel?: () => void;
  initialValues?: TaskCreateInput;
  submitLabel?: string;
}

/**
 * Props for Button component.
 */
export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  loading?: boolean;
}

/**
 * Props for Input component.
 */
export interface InputProps {
  label: string;
  type?: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
}
```

---

## State Flow Diagrams

### Authentication Flow

```
┌──────────────┐
│ Unauthenticated │
└────────┬─────────┘
         │
         ├─── Signup ───► Registration ───► Auto-Login ───┐
         │                                                 │
         └─── Login ────► Authentication ────────────────►┤
                                                           │
                                                           ▼
                                                  ┌─────────────────┐
                                                  │  Authenticated  │
                                                  └────────┬────────┘
                                                           │
                                                           ├─► Dashboard
                                                           │
                                                           └─► Logout ───► Unauthenticated
```

### Task Management Flow

```
┌─────────────┐
│ Empty State │
└──────┬──────┘
       │
       ▼
  Create Task ───► Task List (Pending)
                      │
                      ├─► Mark Complete ───► Task List (Completed)
                      │
                      ├─► Edit ───► Updated Task
                      │
                      └─► Delete (Confirm) ───► Task Removed
```

---

## Validation Rules

### Client-Side Validation

| Field | Rule | Error Message |
|-------|------|---------------|
| email | Valid format | "Please enter a valid email address" |
| password | Min 8 characters | "Password must be at least 8 characters" |
| name | Not empty | "Name is required" |
| task title | Not empty | "Task title is required" |
| task title | Max 255 chars | "Title must be 255 characters or less" |

### Form Behaviors

| Event | Behavior |
|-------|----------|
| Blur | Validate single field |
| Submit | Validate all fields |
| Invalid | Show error, prevent submission |
| Success | Clear form, show success message |
| API Error | Show error message, keep form data |

---

## Data Flow

### Task List Loading

```
1. Component mounts
2. Set loading = true
3. Fetch session from Better Auth
4. Call API with user_id and token
5. Set tasks from response
6. Set loading = false
```

### Task Creation

```
1. User fills form
2. Client validates input
3. Set submitting = true
4. Call API POST with task data
5. On success: Add to local state, clear form
6. On error: Show error message
7. Set submitting = false
```

### Task Update (Status Toggle)

```
1. User clicks complete/uncomplete
2. Optimistic UI update (instant feedback)
3. Call API PUT with new status
4. On success: Confirm state
5. On error: Revert UI, show error
```

---

## Performance Considerations

1. **Lazy Load Components**: Use dynamic imports for less critical components
2. **Memoization**: Use React.memo for TaskItem to prevent unnecessary re-renders
3. **Debounce**: Debounce search/filter if added later
4. **Image Optimization**: Use Next.js Image component if images added
5. **Code Splitting**: App Router automatically code-splits by route

---

## Accessibility Requirements

| Requirement | Implementation |
|-------------|----------------|
| Keyboard navigation | Tab order, Enter to submit |
| Screen reader support | Semantic HTML, ARIA labels |
| Focus indicators | Visible focus rings |
| Error announcements | aria-live for dynamic errors |
| Color contrast | WCAG AA compliant colors |
