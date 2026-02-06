# Component Contracts: Frontend Web Application

**Feature**: 003-nextjs-frontend
**Date**: 2026-02-05

## Component Architecture

### Component Hierarchy

```
App (Root Layout)
│
├── (auth) Route Group
│   ├── Auth Layout
│   ├── Login Page
│   │   └── LoginForm
│   └── Signup Page
│       └── SignupForm
│
└── (dashboard) Route Group
    └── Dashboard Layout
        ├── LogoutButton
        └── Dashboard Page
            ├── TaskForm
            ├── TaskList
            │   ├── TaskItem (multiple)
            │   └── EmptyState (conditional)
            └── LoadingSpinner (conditional)
```

---

## Auth Components

### SignupForm

**Purpose**: Collect user registration information

**Props**: None (self-contained)

**State**:
- email: string
- password: string
- name: string
- errors: FormErrors
- isSubmitting: boolean

**Events**:
- onSubmit: Calls Better Auth signup API
- onChange: Updates form fields with validation

**API Calls**:
- POST `/api/auth/sign-up`

---

### LoginForm

**Purpose**: Authenticate existing users

**Props**: None (self-contained)

**State**:
- email: string
- password: string
- errors: FormErrors
- isSubmitting: boolean

**Events**:
- onSubmit: Calls Better Auth login API
- onChange: Updates form fields with validation

**API Calls**:
- POST `/api/auth/sign-in/email`

---

### LogoutButton

**Purpose**: Allow users to log out

**Props**: None (self-contained)

**State**: None

**Events**:
- onClick: Calls Better Auth logout API, redirects to login

**API Calls**:
- POST `/api/auth/sign-out`

---

## Task Components

### TaskList

**Purpose**: Display all user tasks or empty state

**Props**:
```typescript
interface TaskListProps {
  userId: string;
}
```

**State**:
- tasks: Task[]
- loading: boolean
- error: string | null

**Events**:
- onMount: Fetch tasks from API
- onTaskUpdate: Handle task mutations
- onTaskDelete: Remove task from list
- onTaskCreate: Add new task to list

**API Calls**:
- GET `/api/users/{userId}/tasks`

---

### TaskItem

**Purpose**: Display single task with actions

**Props**:
```typescript
interface TaskItemProps {
  task: Task;
  onUpdate: (id: string, updates: TaskUpdateInput) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onToggleComplete: (id: string) => Promise<void>;
}
```

**State**:
- isEditing: boolean
- editedTitle: string
- editedDescription: string

**Events**:
- onToggleComplete: Change task status
- onEdit: Enter edit mode
- onSave: Save edits via API
- onCancel: Discard edits
- onDelete: Delete task with confirmation

**Visual States**:
- Default: Show title, description, status, actions
- Editing: Show input fields for title/description
- Loading: Disable actions, show spinner
- Completed: Visual distinction (strikethrough, gray)

---

### TaskForm

**Purpose**: Create new tasks

**Props**:
```typescript
interface TaskFormProps {
  userId: string;
  onTaskCreated: (task: Task) => void;
}
```

**State**:
- title: string
- description: string
- errors: FormErrors
- isSubmitting: boolean

**Events**:
- onSubmit: Create task via API
- onChange: Update form fields with validation
- onSuccess: Clear form, call onTaskCreated callback

**API Calls**:
- POST `/api/users/{userId}/tasks`

---

### EmptyState

**Purpose**: Show friendly message when no tasks exist

**Props**: None

**Renders**: Message encouraging user to create their first task

---

## UI Primitive Components

### Button

**Props**:
```typescript
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  loading?: boolean;
}
```

**Variants**:
- primary: Blue background, white text (main actions)
- secondary: White background, border (cancel actions)
- danger: Red background, white text (delete actions)

---

### Input

**Props**:
```typescript
interface InputProps {
  label: string;
  type?: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
}
```

**Features**:
- Accessible label
- Error message display below input
- Red border when error present

---

### Card

**Props**:
```typescript
interface CardProps {
  children: React.ReactNode;
  className?: string;
}
```

**Purpose**: Container component with consistent padding and border

---

### LoadingSpinner

**Props**:
```typescript
interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
}
```

**Purpose**: Animated loading indicator (CSS animation)

---

## API Integration Patterns

### Task Operations

| Operation | HTTP Method | Endpoint | Optimistic Update |
|-----------|-------------|----------|-------------------|
| List | GET | `/api/users/{id}/tasks` | No |
| Create | POST | `/api/users/{id}/tasks` | Add to list after success |
| Update | PUT | `/api/users/{id}/tasks/{taskId}` | Update in list after success |
| Delete | DELETE | `/api/users/{id}/tasks/{taskId}` | Remove from list after success |
| Toggle Status | PUT | `/api/users/{id}/tasks/{taskId}` | Optimistic (instant feedback) |

### Error Handling

| Status | Handling |
|--------|----------|
| 200/201 | Success, update UI |
| 401 | Redirect to login |
| 404 | Show "not found" message |
| 422 | Show validation errors |
| 500 | Show generic error message |

---

## Responsive Design

### Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile | < 640px | Single column, full width |
| Tablet | 640px - 1024px | Single column, max width container |
| Desktop | > 1024px | Single column, centered, max width |

### Mobile Optimizations

- Touch-friendly button sizes (min 44x44px)
- Swipe gestures for task actions (optional enhancement)
- Simplified layout on small screens
- Fixed header with logout button
