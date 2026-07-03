'use client';

import Sidebar from '@components/Sidebar';
import AIChat from '@components/AIChat';

export default function AIPage() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-50">
        <div className="max-w-4xl mx-auto p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">AI Financial Assistant</h1>
          <p className="text-gray-600 mb-8">
            Ask me anything about budgeting, saving, investing, or managing your finances. I'm here to help!
          </p>

          {/* Tips */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-2">💰 Ask about budgeting</h3>
              <p className="text-gray-600 text-sm">Get personalized budgeting tips based on your spending patterns</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-2">📊 Analyze your spending</h3>
              <p className="text-gray-600 text-sm">Understand your spending habits and find ways to save</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-2">🎯 Financial goals</h3>
              <p className="text-gray-600 text-sm">Get advice on setting and achieving your financial goals</p>
            </div>
          </div>

          {/* Chat */}
          <div className="bg-white rounded-lg shadow p-6">
            <AIChat />
          </div>
        </div>
      </div>
    </div>
  );
}
