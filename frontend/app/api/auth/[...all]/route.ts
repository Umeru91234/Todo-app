/**
 * Better Auth API catch-all route.
 * Handles all authentication endpoints: /api/auth/*
 */
import { auth } from "@/lib/auth";

export const GET = auth.handler;
export const POST = auth.handler;
