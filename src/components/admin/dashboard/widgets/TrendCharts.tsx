import TrendChart from "@/components/admin/dashboard/TrendChart";
import { DashboardStats } from "@/lib/types/admin";

interface TrendChartsProps {
  stats: DashboardStats;
}

export default function TrendCharts({ stats }: TrendChartsProps) {
  const reservationsTrendData = stats.reservationsTrendData || [12, 19, 15, 25, 22, 30, 28];
  const visitorsTrendData = stats.visitorsTrendData || [850, 920, 1050, 980, 1100, 1180, 1247];
  const trendLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <TrendChart
        title="Reservations This Week"
        data={reservationsTrendData}
        labels={trendLabels}
        trend={{ value: stats.reservationsTrend || 12.5, isPositive: (stats.reservationsTrend || 0) >= 0 }}
      />
      <TrendChart
        title="Website Traffic"
        data={visitorsTrendData}
        labels={trendLabels}
        trend={{ value: stats.visitorsTrend || 8.3, isPositive: (stats.visitorsTrend || 0) >= 0 }}
      />
    </div>
  );
}
