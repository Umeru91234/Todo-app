/**
 * Task entity matching backend API response structure.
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
