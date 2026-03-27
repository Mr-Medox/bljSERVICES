import { CalendarCheck, MessageSquare, Users, Clock } from "lucide-react";
import MetricCard from "@/components/admin/dashboard/MetricCard";
import { DashboardStats } from "@/lib/types/admin";

interface PrimaryMetricsProps {
  stats: DashboardStats;
}

export default function PrimaryMetrics({ stats }: PrimaryMetricsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <MetricCard
        title="Total Reservations"
        value={stats.totalReservations}
        icon={CalendarCheck}
        trend={{ value: stats.reservationsTrend, isPositive: stats.reservationsTrend >= 0 }}
        delay={0}
        iconColor="text-cyan-400"
      />
      <MetricCard
        title="Pending Requests"
        value={stats.pendingReservations}
        icon={Clock}
        delay={0.1}
        iconColor="text-amber-400"
      />
      <MetricCard
        title="Unread Messages"
        value={stats.unreadMessages}
        icon={MessageSquare}
        delay={0.2}
        iconColor="text-purple-400"
      />
      <MetricCard
        title="Website Visitors"
        value={stats.websiteVisitors}
        icon={Users}
        trend={{ value: stats.visitorsTrend, isPositive: stats.visitorsTrend >= 0 }}
        delay={0.3}
        iconColor="text-emerald-400"
      />
    </div>
  );
}
