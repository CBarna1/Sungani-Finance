'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold">Sungani</h1>
        <div className="flex gap-4">
          <Link
            href="/auth/login"
            className="px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </Link>
          <Link
            href="/auth/signup"
            className="px-6 py-2 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition font-semibold"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-6">Smart Money Management for Zambia</h2>
            <p className="text-xl text-blue-100 mb-8">
              Track your spending, manage budgets, pay bills, and get AI-powered financial advice all in one place.
            </p>
            <Link
              href="/auth/signup"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Get Started Now
            </Link>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <div className="bg-blue-500 bg-opacity-50 backdrop-blur rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-2">💰 Track Transactions</h3>
              <p className="text-blue-100">Record all your income and expenses in one place</p>
            </div>
            <div className="bg-blue-500 bg-opacity-50 backdrop-blur rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-2">📊 Budget Management</h3>
              <p className="text-blue-100">Set and monitor budgets across different categories</p>
            </div>
            <div className="bg-blue-500 bg-opacity-50 backdrop-blur rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-2">📋 Bill Tracking</h3>
              <p className="text-blue-100">Never miss a bill payment with automated reminders</p>
            </div>
            <div className="bg-blue-500 bg-opacity-50 backdrop-blur rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-2">🤖 AI Assistant</h3>
              <p className="text-blue-100">Get personalized financial advice powered by AI</p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-blue-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12">Why Choose Sungani?</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h4 className="font-semibold mb-2">Secure & Private</h4>
              <p className="text-blue-200">Your financial data is encrypted and secure</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h4 className="font-semibold mb-2">Fast & Easy</h4>
              <p className="text-blue-200">Simple interface designed for everyone</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">📱</div>
              <h4 className="font-semibold mb-2">Works Everywhere</h4>
              <p className="text-blue-200">Access on web and mobile devices</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌍</div>
              <h4 className="font-semibold mb-2">Built for Zambia</h4>
              <p className="text-blue-200">Support for local payment methods</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
