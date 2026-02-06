import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 max-w-4xl py-12">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About Todo App</h1>

          <div className="prose prose-gray max-w-none">
            <p className="text-lg text-gray-700 mb-6">
              Welcome to Todo App, a simple and elegant task management solution designed to help you stay organized and productive.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-6">
              Our mission is to provide a clean, intuitive, and efficient way for individuals to manage their daily tasks and responsibilities.
              We believe that staying organized shouldn't be complicated or time-consuming.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Features</h2>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Create and manage your tasks with ease</li>
              <li>Organize tasks with categories and priorities</li>
              <li>Secure authentication and data protection</li>
              <li>Cross-device synchronization</li>
              <li>Responsive design for all screen sizes</li>
              <li>Light and clean interface</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Security & Privacy</h2>
            <p className="text-gray-700 mb-6">
              We take your privacy seriously. All your data is securely stored and encrypted.
              We never share your personal information with third parties.
            </p>

            <div className="mt-8">
              <Link
                href="/"
                className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}