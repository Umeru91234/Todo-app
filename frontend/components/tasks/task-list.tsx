import React from 'react';
import { Task } from '@/types/task';
import { TaskItem } from '@/components/tasks/task-item';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface TaskListProps {
  tasks: Task[];
  onTasksUpdate: (tasks: Task[]) => void;
}

export function TaskList({ tasks, onTasksUpdate }: TaskListProps) {
  const handleTaskUpdate = (updatedTask: Task) => {
    const updatedTasks = tasks.map(task =>
      task.id === updatedTask.id ? updatedTask : task
    );
    onTasksUpdate(updatedTasks);
  };

  const handleTaskDelete = (taskId: string) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    onTasksUpdate(updatedTasks);
  };

  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="text-gray-900">Your Tasks ({tasks.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {tasks.length === 0 ? (
          <p className="text-gray-500 italic py-4 text-center">No tasks yet. Add your first task!</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onUpdate={handleTaskUpdate}
                onDelete={handleTaskDelete}
              />
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}