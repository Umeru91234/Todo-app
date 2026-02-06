import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 max-w-4xl py-12">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Contact Us</h1>

          <div className="prose prose-gray max-w-none">
            <p className="text-lg text-gray-700 mb-6">
              Have questions, feedback, or need assistance? We'd love to hear from you.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">General Inquiries</h2>
                <p className="text-gray-700 mb-2">Email: hello@todoapp.com</p>
                <p className="text-gray-700">We typically respond within 24 hours.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Support</h2>
                <p className="text-gray-700 mb-2">Email: support@todoapp.com</p>
                <p className="text-gray-700">Technical support and account assistance.</p>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-blue-800 mb-2">Feedback</h2>
              <p className="text-blue-700">
                Your feedback helps us improve our service. Please let us know about your experience or suggest new features.
              </p>
            </div>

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