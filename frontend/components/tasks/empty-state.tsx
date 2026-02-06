import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface EmptyStateProps {
  onCreateTaskClick: () => void;
}

export function EmptyState({ onCreateTaskClick }: EmptyStateProps) {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-lg font-medium">No tasks yet</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-500 text-center mb-4">
          Get started by creating your first task
        </p>
        <div className="flex justify-center">
          <button
            onClick={onCreateTaskClick}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Create your first task
          </button>
        </div>
      </CardContent>
    </Card>
  );
}