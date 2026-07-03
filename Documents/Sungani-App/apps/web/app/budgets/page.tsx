'use client';

import Sidebar from '@components/Sidebar';
import BudgetCard from '@components/BudgetCard';
import { useState } from 'react';

interface Budget {
  id: string;
  name: string;
  spent: number;
  limit: number;
  color: string;
}

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>([
    { id: '1', name: 'Food & Dining', spent: 450, limit: 600, color: 'bg-orange-500' },
    { id: '2', name: 'Transport', spent: 320, limit: 400, color: 'bg-blue-500' },
    { id: '3', name: 'Entertainment', spent: 550, limit: 500, color: 'bg-purple-500' },
    { id: '4', name: 'Utilities', spent: 350, limit: 400, color: 'bg-green-500' },
  ]);

  const [formData, setFormData] = useState({ name: '', limit: '' });

  const handleAddBudget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.limit) return;

    const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500'];
    const newBudget: Budget = {
      id: Date.now().toString(),
      name: formData.name,
      spent: 0,
      limit: parseFloat(formData.limit),
      color: colors[budgets.length % colors.length],
    };

    setBudgets([...budgets, newBudget]);
    setFormData({ name: '', limit: '' });
  };

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Budgets</h1>

          {/* Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-500 text-sm">Total Budget</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">${totalBudget.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-500 text-sm">Total Spent</p>
              <p className="text-3xl font-bold text-red-600 mt-2">${totalSpent.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-500 text-sm">Remaining</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                ${(totalBudget - totalSpent).toFixed(2)}
              </p>
            </div>
          </div>

          {/* Add Budget Form */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create New Budget</h2>
            <form onSubmit={handleAddBudget} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Budget Category"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Monthly Limit"
                  step="0.01"
                  value={formData.limit}
                  onChange={(e) => setFormData({ ...formData, limit: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Create Budget
              </button>
            </form>
          </div>

          {/* Budgets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {budgets.map((budget) => (
              <BudgetCard key={budget.id} {...budget} />
            ))}
          </div>

          {/* Tips */}
          <div className="mt-12 bg-blue-50 rounded-lg p-6 border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">💡 Budgeting Tips</h3>
            <ul className="text-blue-800 space-y-1 text-sm">
              <li>• Set realistic budgets based on your average spending</li>
              <li>• Review your budgets monthly and adjust as needed</li>
              <li>• Track every transaction to stay on top of your spending</li>
              <li>• Save 20% of your income for emergencies</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
