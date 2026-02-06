# Research: Frontend Web Application

**Feature**: 003-nextjs-frontend
**Date**: 2026-02-05
**Status**: Complete

## Research Questions

### RQ-001: Better Auth Configuration in Next.js App Router

**Question**: How to properly configure Better Auth with Next.js 16+ App Router?

**Decision**: Use Better Auth with database adapter, configure via catch-all API route

**Rationale**:
- Better Auth provides first-class Next.js App Router support
- Catch-all route pattern (`[...all]/route.ts`) handles all auth endpoints
- Database adapter stores sessions in existing Neon PostgreSQL
- JWT plugin provides stateless token generation

**Alternatives Considered**:
1. NextAuth.js - Rejected: Constitution specifies Better Auth
2. Custom auth implementation - Rejected: Security risk, reinventing wheel
3. Auth0/Clerk - Rejected: External service dependency

**Implementation Pattern**:
```typescript
// lib/auth.ts
import { betterAuth } from "better-auth";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
  },
});
```

---

### RQ-002: API Client with Token Injection

**Question**: How to automatically attach JWT tokens to all API requests?

**Decision**: Create centralized API client that fetches session and adds Authorization header

**Rationale**:
- Single source of truth for API communication
- Automatic token injection prevents forgetting authorization
- Centralized error handling for 401 responses
- Easy to add retry logic or request interceptors later

**Alternatives Considered**:
1. Manual fetch in each component - Rejected: Code duplication, error-prone
2. Axios with interceptors - Rejected: Additional dependency, native fetch sufficient
3. React Query - Rejected: Overkill for simple CRUD

**Implementation Pattern**:
```typescript
// lib/api-client.ts
import { authClient } from "./auth-client";

export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const session = await authClient.getSession();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`,
    {
      ...options,
      headers: {
        ...options.headers,
        "Content-Type": "application/json",
        ...(session?.user && {
          Authorization: `Bearer ${session.session.token}`,
        }),
      },
    }
  );

  if (response.status === 401) {
    // Redirect to login
    window.location.href = "/login";
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}
```

---

### RQ-003: State Management Strategy

**Question**: Which state management library to use for task data?

**Decision**: Use React hooks (useState, useEffect) - no external library

**Rationale**:
- Application state is simple (list of tasks, loading, errors)
- Data fetched from server on mount, no complex client-side state
- React hooks provide sufficient functionality
- Reduces bundle size and complexity

**Alternatives Considered**:
1. Redux Toolkit - Rejected: Overkill for simple CRUD app
2. Zustand - Rejected: Not needed for server-driven state
3. React Context - Rejected: Props/hooks sufficient for this scale

**Implementation Pattern**:
```typescript
const [tasks, setTasks] = useState<Task[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  fetchTasks();
}, []);
```

---

### RQ-004: Form Handling Approach

**Question**: How to handle form validation and submission?

**Decision**: Controlled components with client-side validation, uncontrolled server validation

**Rationale**:
- Controlled inputs provide immediate feedback
- Client-side validation prevents unnecessary API calls
- Server-side validation is authoritative
- React hook form not needed for simple forms

**Implementation Pattern**:
```typescript
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [errors, setErrors] = useState<Record<string, string>>({});

const validateForm = () => {
  const newErrors: Record<string, string> = {};
  if (!email.includes("@")) newErrors.email = "Invalid email";
  if (password.length < 8) newErrors.password = "Min 8 characters";
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

---

### RQ-005: Route Protection Pattern

**Question**: How to protect dashboard routes from unauthenticated access?

**Decision**: Use Next.js middleware to check auth status and redirect

**Rationale**:
- Middleware runs before page renders (no flash of content)
- Centralized auth logic, not repeated in each page
- Can check session server-side for SSR pages
- Better Auth provides helper for session retrieval

**Implementation Pattern**:
```typescript
// middleware.ts
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const protectedRoutes = ["/dashboard"];
  const isProtected = protectedRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  if (isProtected) {
    const session = request.cookies.get("better-auth.session_token");
    if (!session) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
```

---

### RQ-006: Error Handling Strategy

**Question**: How to display errors to users?

**Decision**: Inline error messages for forms, toast notifications for async operations

**Rationale**:
- Form errors should appear next to relevant fields (immediate context)
- Async operation results (create, update, delete) use toasts for non-blocking feedback
- Simple to implement without external toast library initially

**Alternatives Considered**:
1. React-hot-toast library - Viable alternative if inline gets cluttered
2. Modal dialogs for errors - Rejected: Too disruptive
3. Console.log only - Rejected: Poor UX

**Implementation Pattern**:
```typescript
// Inline errors
{errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

// Simple toast (can use library later)
const [toast, setToast] = useState<string | null>(null);
```

---

### RQ-007: UI Component Library

**Question**: Build custom components or use a component library?

**Decision**: Build minimal custom components with Tailwind CSS

**Rationale**:
- Requirements only need basic inputs, buttons, cards
- Tailwind provides utility classes for styling
- Custom components keep bundle size small
- Shadcn/ui or other libraries add unnecessary complexity

**Components Needed**:
- Button (primary, secondary variants)
- Input (text, email, password)
- Card (container for task items)
- LoadingSpinner (simple animated spinner)

---

## Dependencies Finalized

### Frontend (package.json)

| Package | Version | Purpose |
|---------|---------|---------|
| next | ^15.1.0 | React framework with App Router |
| react | ^19.0.0 | UI library |
| react-dom | ^19.0.0 | React DOM renderer |
| better-auth | latest | Authentication |
| pg | latest | PostgreSQL client (for Better Auth) |
| tailwindcss | ^3.4.0 | CSS framework |
| typescript | ^5.0.0 | Type safety |

### Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| @types/node | latest | Node type definitions |
| @types/react | latest | React type definitions |
| @types/react-dom | latest | React DOM types |
| eslint | latest | Code linting |
| eslint-config-next | latest | Next.js ESLint config |

---

## Resolved Clarifications

All technical unknowns from plan.md have been resolved. No items marked NEEDS CLARIFICATION remain.
