'use client';

import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { LogoutButton } from '@/components/auth/logout-button';

export default function DashboardHeader() {
  const { isAuthenticated } = useAuth();

  return (
    <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Todo App
        </Link>
        <nav className="flex items-center space-x-4">
          <Link
            href="/dashboard"
            className="text-gray-700 hover:text-blue-600 transition-colors mr-4"
          >
            Dashboard
          </Link>
          {isAuthenticated && (
            <LogoutButton />
          )}
        </nav>
      </div>
    </header>
  );
}