interface BudgetCardProps {
  name: string;
  spent: number;
  limit: number;
  icon?: string;
  color?: string;
}

export default function BudgetCard({
  name,
  spent,
  limit,
  color = 'bg-blue-500',
}: BudgetCardProps) {
  const percentage = (spent / limit) * 100;
  const isOverBudget = spent > limit;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-start mb-4">
        <h4 className="font-semibold text-gray-900">{name}</h4>
        <div className={`w-3 h-3 rounded-full ${color}`}></div>
      </div>
      <p className="text-2xl font-bold text-gray-900">
        ${spent.toFixed(2)} / ${limit.toFixed(2)}
      </p>
      <div className="mt-4">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${
              isOverBudget ? 'bg-red-500' : 'bg-green-500'
            }`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          ></div>
        </div>
        <p className={`text-sm mt-2 ${isOverBudget ? 'text-red-600' : 'text-gray-600'}`}>
          {isOverBudget
            ? `Over budget by $${(spent - limit).toFixed(2)}`
            : `${(100 - percentage).toFixed(0)}% remaining`}
        </p>
      </div>
    </div>
  );
}
