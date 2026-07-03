'use client';

import Sidebar from '@components/Sidebar';
import StatCard from '@components/StatCard';
import RecentTransactions from '@components/RecentTransactions';
import BudgetCard from '@components/BudgetCard';
import AIChat from '@components/AIChat';
import { useState } from 'react';

export default function Dashboard() {
  // Mock data - in production this would come from API
  const [stats] = useState({
    balance: 15250.5,
    spent: 3420.25,
    budgeted: 5000,
    bills: 1250,
  });

  const [transactions] = useState([
    {
      id: '1',
      description: 'Grocery Shopping',
      amount: 125.5,
      type: 'expense' as const,
      category: 'Food',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      description: 'Salary',
      amount: 5000,
      type: 'income' as const,
      category: 'Income',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '3',
      description: 'Electricity Bill',
      amount: 250,
      type: 'expense' as const,
      category: 'Utilities',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]);

  const [budgets] = useState([
    { name: 'Food & Dining', spent: 450, limit: 600, color: 'bg-orange-500' },
    { name: 'Transport', spent: 320, limit: 400, color: 'bg-blue-500' },
    { name: 'Entertainment', spent: 550, limit: 500, color: 'bg-purple-500' },
    { name: 'Utilities', spent: 350, limit: 400, color: 'bg-green-500' },
  ]);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's your financial overview.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard title="Current Balance" value={`$${stats.balance.toFixed(2)}`} />
            <StatCard title="This Month Spent" value={`$${stats.spent.toFixed(2)}`} trend="up" trendPercent={12} />
            <StatCard title="Monthly Budget" value={`$${stats.budgeted.toFixed(2)}`} />
            <StatCard title="Upcoming Bills" value={`$${stats.bills.toFixed(2)}`} />
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Recent Transactions */}
              <RecentTransactions transactions={transactions} />

              {/* Budgets */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Budget Status</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {budgets.map((budget, idx) => (
                    <BudgetCard key={idx} {...budget} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">AI Assistant</h2>
              <AIChat />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
