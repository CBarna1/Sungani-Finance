export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down';
  trendPercent?: number;
}

export default function StatCard({
  title,
  value,
  subtitle,
  trend,
  trendPercent,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
      {subtitle && <p className="text-gray-600 text-sm mt-1">{subtitle}</p>}
      {trendPercent !== undefined && (
        <p
          className={`text-sm mt-2 ${
            trend === 'up' ? 'text-red-600' : 'text-green-600'
          }`}
        >
          {trend === 'up' ? '↑' : '↓'} {trendPercent}% from last month
        </p>
      )}
    </div>
  );
}
