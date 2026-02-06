'use client';

import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Footer from '@/components/footer';
import Header from '@/components/header';

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (isLoading || !mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-700">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center bg-white rounded-2xl shadow-lg p-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Manage Your Tasks Efficiently
          </h1>
          <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
            A simple and elegant todo application to help you stay organized and productive.
            Get started today and boost your productivity!
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            {!isAuthenticated ? (
              <>
                <Link
                  href="/signup"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
                >
                  Get Started
                </Link>
                <Link
                  href="/login"
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
                >
                  Sign In
                </Link>
              </>
            ) : (
              <Link
                href="/dashboard"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
              >
                Go to Dashboard
              </Link>
            )}
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gray-50 p-6 rounded-xl shadow">
              <div className="text-blue-600 text-2xl mb-4 font-bold">1</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Easy Task Management</h3>
              <p className="text-gray-700">
                Create, update, and organize your tasks with ease.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl shadow">
              <div className="text-blue-600 text-2xl mb-4 font-bold">2</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure & Private</h3>
              <p className="text-gray-700">
                Your data is protected with industry-standard security measures.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl shadow">
              <div className="text-blue-600 text-2xl mb-4 font-bold">3</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Responsive Design</h3>
              <p className="text-gray-700">
                Access your tasks from any device, anywhere.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
