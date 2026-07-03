'use client';

import Sidebar from '@components/Sidebar';
import { useState } from 'react';

interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  frequency: 'monthly' | 'quarterly' | 'annually';
  status: 'paid' | 'pending' | 'overdue';
}

export default function BillsPage() {
  const [bills, setBills] = useState<Bill[]>([
    { id: '1', name: 'Electricity', amount: 250, dueDate: '2026-05-15', frequency: 'monthly', status: 'pending' },
    { id: '2', name: 'Internet', amount: 80, dueDate: '2026-05-20', frequency: 'monthly', status: 'paid' },
    { id: '3', name: 'Water', amount: 120, dueDate: '2026-05-25', frequency: 'monthly', status: 'pending' },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    dueDate: '',
    frequency: 'monthly' as const,
  });

  const handleAddBill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.amount || !formData.dueDate) return;

    const newBill: Bill = {
      id: Date.now().toString(),
      name: formData.name,
      amount: parseFloat(formData.amount),
      dueDate: formData.dueDate,
      frequency: formData.frequency,
      status: 'pending',
    };

    setBills([...bills, newBill]);
    setFormData({ name: '', amount: '', dueDate: '', frequency: 'monthly' });
  };

  const handleTogglePaid = (id: string) => {
    setBills(
      bills.map((bill) =>
        bill.id === id
          ? { ...bill, status: bill.status === 'paid' ? 'pending' : 'paid' }
          : bill
      )
    );
  };

  const totalDue = bills.filter((b) => b.status !== 'paid').reduce((sum, b) => sum + b.amount, 0);
  const paidBills = bills.filter((b) => b.status === 'paid').length;

  const statusColors = {
    paid: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    overdue: 'bg-red-100 text-red-800',
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Bills</h1>

          {/* Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-500 text-sm">Total Due</p>
              <p className="text-3xl font-bold text-red-600 mt-2">${totalDue.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-500 text-sm">Bills Paid</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{paidBills}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-500 text-sm">Pending Bills</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">
                {bills.length - paidBills}
              </p>
            </div>
          </div>

          {/* Add Bill Form */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Add New Bill</h2>
            <form onSubmit={handleAddBill} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Bill Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Amount"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                  value={formData.frequency}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      frequency: e.target.value as 'monthly' | 'quarterly' | 'annually',
                    })
                  }
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="annually">Annually</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Add Bill
              </button>
            </form>
          </div>

          {/* Bills List */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Your Bills</h2>
            </div>
            <div className="divide-y">
              {bills.length === 0 ? (
                <div className="px-6 py-8 text-center text-gray-500">No bills added yet</div>
              ) : (
                bills.map((bill) => (
                  <div key={bill.id} className="px-6 py-4 flex justify-between items-center hover:bg-gray-50">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <p className="font-medium text-gray-900">{bill.name}</p>
                        <span className={`px-2 py-1 text-xs font-semibold rounded ${statusColors[bill.status]}`}>
                          {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        Due: {new Date(bill.dueDate).toLocaleDateString()} • {bill.frequency}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="font-semibold text-gray-900">${bill.amount.toFixed(2)}</p>
                      <button
                        onClick={() => handleTogglePaid(bill.id)}
                        className={`px-3 py-1 rounded font-medium text-sm ${
                          bill.status === 'paid'
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {bill.status === 'paid' ? 'Mark Pending' : 'Mark Paid'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
