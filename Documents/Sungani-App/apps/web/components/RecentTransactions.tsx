'use client';

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'expense' | 'income';
  category?: string;
  createdAt: string;
}

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({
  transactions,
}: RecentTransactionsProps) {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
      </div>
      <div className="divide-y">
        {transactions.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500">
            No transactions yet
          </div>
        ) : (
          transactions.map((tx) => (
            <div
              key={tx.id}
              className="px-6 py-4 flex justify-between items-center hover:bg-gray-50"
            >
              <div>
                <p className="font-medium text-gray-900">{tx.description}</p>
                <p className="text-sm text-gray-500">
                  {tx.category} • {new Date(tx.createdAt).toLocaleDateString()}
                </p>
              </div>
              <p
                className={`font-semibold ${
                  tx.type === 'expense' ? 'text-red-600' : 'text-green-600'
                }`}
              >
                {tx.type === 'expense' ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
