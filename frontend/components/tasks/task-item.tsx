import React, { useState } from 'react';
import { Task } from '@/types/task';
import { useApi } from '@/lib/use-api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';

interface TaskItemProps {
  task: Task;
  onUpdate: (updatedTask: Task) => void;
  onDelete: (taskId: string) => void;
}

export function TaskItem({ task, onUpdate, onDelete }: TaskItemProps) {
  const {
    updateExistingTask,
    removeTask
  } = useApi();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleComplete = async () => {
    try {
      setIsLoading(true);
      const updatedTask = await updateExistingTask(task.id, {
        ...task,
        status: task.status === 'completed' ? 'pending' : 'completed',
        description: task.description === null ? undefined : task.description
      });
      if (updatedTask) {
        onUpdate(updatedTask);
        toast.success(`Task marked as ${task.status === 'completed' ? 'pending' : 'completed'}!`);
      }
    } catch (error) {
      console.error('Error toggling task completion:', error);
      toast.error('Failed to update task status');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveEdit = async () => {
    try {
      setIsLoading(true);
      const updatedTask = await updateExistingTask(task.id, {
        ...task,
        title,
        description,
      });
      if (updatedTask) {
        onUpdate(updatedTask);
        setIsEditing(false);
        toast.success('Task updated successfully!');
      }
    } catch (error) {
      console.error('Error updating task:', error);
      toast.error('Failed to update task');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setTitle(task.title);
    setDescription(task.description || '');
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      setIsLoading(true);
      await removeTask(task.id);
      onDelete(task.id);
      toast.success('Task deleted successfully!');
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Failed to delete task');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <li className="border-b border-gray-200 -mx-6 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1 min-w-0">
          <input
            type="checkbox"
            checked={task.status === 'completed'}
            onChange={handleToggleComplete}
            disabled={isLoading}
            className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
          />

          {isEditing ? (
            <div className="flex-1 space-y-2">
              <div>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border-gray-300"
                  placeholder="Task title"
                  autoFocus
                />
              </div>
              <div>
                <Input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border-gray-300"
                  placeholder="Task description (optional)"
                />
              </div>
              <div className="flex space-x-2 mt-1">
                <Button
                  type="button"
                  onClick={handleSaveEdit}
                  disabled={isLoading}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isLoading ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-1 h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </span>
                  ) : 'Save'}
                </Button>
                <Button
                  type="button"
                  onClick={handleCancelEdit}
                  variant="outline"
                  disabled={isLoading}
                  size="sm"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex-1 min-w-0">
              <p className={`${task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                {task.title}
              </p>
              {task.description && (
                <p className={`text-sm ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-500'}`}>
                  {task.description}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2 ml-4">
          {!isEditing && (
            <>
              <Button
                type="button"
                onClick={() => setIsEditing(true)}
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                {isLoading ? (
                  <svg className="animate-spin -ml-1 mr-1 h-3 w-3 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : 'Edit'}
              </Button>
              <Button
                type="button"
                onClick={handleDelete}
                variant="destructive"
                size="sm"
                disabled={isLoading}
              >
                {isLoading ? (
                  <svg className="animate-spin -ml-1 mr-1 h-3 w-3 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : 'Delete'}
              </Button>
            </>
          )}
        </div>
      </div>
    </li>
  );
}