'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/types/task';
import { TaskForm } from '@/components/tasks/task-form';
import { TaskList } from '@/components/tasks/task-list';
import { EmptyState } from '@/components/tasks/empty-state';
import { useApi } from '@/lib/use-api';
import { toast } from '@/components/ui/toast';

export default function DashboardPage() {
  const {
    loading,
    error,
    fetchAllTasks,
    createNewTask
  } = useApi();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setIsInitialLoad(true);
    const userTasks = await fetchAllTasks();
    if (userTasks) {
      setTasks(userTasks);
    }
    setIsInitialLoad(false);
  };

  const handleCreateTask = async (title: string, description?: string) => {
    try {
      const newTask = await createNewTask(title, description);
      if (newTask) {
        setTasks([newTask, ...tasks]);
        return { success: true };
      } else {
        return { success: false, error: 'Failed to create task. Please try again.' };
      }
    } catch (err) {
      console.error('Error creating task:', err);
      return { success: false, error: 'Failed to create task. Please try again.' };
    }
  };

  if (isInitialLoad || loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-md p-4">
        <p className="text-red-700 dark:text-red-300">{error}</p>
        <button
          onClick={loadTasks}
          className="mt-2 px-4 py-2 bg-red-600 dark:bg-red-700 text-white rounded-md hover:bg-red-700 dark:hover:bg-red-600"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="md:flex md:items-center md:justify-between mb-6">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            My Tasks
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <TaskForm onCreateTask={handleCreateTask} />

        {tasks.length > 0 ? (
          <TaskList tasks={tasks} onTasksUpdate={setTasks} />
        ) : (
          <EmptyState onCreateTaskClick={() => document.getElementById('task-title-input')?.focus()} />
        )}
      </div>
    </div>
  );
}