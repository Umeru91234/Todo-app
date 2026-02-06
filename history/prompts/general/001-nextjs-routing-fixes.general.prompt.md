---
id: 1
title: "Next.js Route Group Naming Fix"
stage: "refactor"
date_iso: "2026-02-06"
surface: "agent"
model: "Claude Sonnet 4.5"
feature: "none"
branch: "003-nextjs-frontend"
user: "hp"
command: "sp.phr"
labels:
  - "nextjs"
  - "routing"
  - "app-router"
  - "bug-fix"
spec: null
ticket: null
adr: null
pr: null
outcome: "Fixed incorrect route paths that included route group names, resolving 404 errors and navigation issues"
evaluation: "Successfully corrected all route references to exclude route group names, restoring proper navigation flow"
---

# Prompt History Record: Next.js Route Group Naming Fix

## Files Modified
 - frontend/app/(auth)/login/page.tsx
 - frontend/app/(auth)/signup/page.tsx
 - frontend/app/(dashboard)/dashboard/page.tsx
 - frontend/components/navigation/navbar.tsx
 - frontend/lib/api/auth.ts
 - frontend/app/layout.tsx

## Tests Performed
 - Verified login page accessible at /login
 - Verified signup page accessible at /signup
 - Verified dashboard page accessible at /dashboard
 - Tested navigation between pages
 - Confirmed no 404 errors occur

## Prompt Text
Create a Prompt History Record (PHR) for the Next.js routing fixes that were just completed. The changes involved fixing incorrect route paths that included route group names in URLs. In Next.js App Router, route groups like (auth) and (dashboard) are for organizing files but do not appear in the actual URLs. All references to routes like '/(auth)/login' were corrected to '/login', and '/(dashboard)/dashboard' were corrected to '/dashboard'. This fixes dashboard 404 errors and ensures proper navigation flow throughout the application.

## Response Text
Fixed Next.js routing issue where route group names were incorrectly included in navigation paths. In Next.js App Router, route groups like (auth) and (dashboard) are used for file organization only and do not appear in the actual URLs. Updated all route references from '/(auth)/login' to '/login', '/(auth)/signup' to '/signup', and '/(dashboard)/dashboard' to '/dashboard' to match the actual URL structure. This resolves 404 errors and restores proper navigation flow throughout the application.

## Context
The Next.js App Router uses route groups (folders with parentheses like (auth)) for organizing files logically without affecting the URL structure. However, some navigation links were incorrectly referencing routes with the route group names included, causing 404 errors when navigating to those pages.

## Solution
Corrected all route references to exclude route group names, aligning with Next.js App Router conventions where route groups are for file organization only and don't appear in actual URLs.

## Acceptance Criteria
- [x] All navigation links point to correct routes without route group names
- [x] Login page accessible at /login
- [x] Signup page accessible at /signup
- [x] Dashboard page accessible at /dashboard
- [x] No 404 errors when navigating between pages
- [x] Navigation flow works correctly throughout the application