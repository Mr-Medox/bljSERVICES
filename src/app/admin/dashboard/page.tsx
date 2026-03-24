"use client";

import { useQuery } from "@tanstack/react-query";
import { 
  CalendarCheck, 
  MessageSquare, 
  Users, 
  TrendingUp,
  Clock,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import MetricCard from "@/components/admin/dashboard/MetricCard";
import ReservationsSection from "@/components/admin/dashboard/ReservationsSection";
import TrendChart from "@/components/admin/dashboard/TrendChart";
import { dashboardApi } from "@/lib/api/dashboard";
import { Skeleton } from "@/components/ui/skeleton";
import { mockDashboardStats, mockReservations, isMockMode } from "@/lib/mockData";

export default function DashboardPage() {
  const useMock = isMockMode();

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: dashboardApi.getStats,
    enabled: !useMock,
  });

  const { data: reservations, isLoading: reservationsLoading } = useQuery({
    queryKey: ["dashboard-reservations"],
    queryFn: async () => {
      if (useMock) return mockReservations;
      
      // Import reservations API
      const { getReservations } = await import('@/lib/api/reservations');
      const allReservations = await getReservations();
      
      // Return last 6 non-archived reservations
      return allReservations
        .filter(r => r.status !== 'archived')
        .slice(0, 6);
    },
  });

  // Use mock data if in mock mode, otherwise use API data
  const displayStats = useMock ? mockDashboardStats : stats;

  // Mock trend data for charts (will be replaced by API data)
  const reservationsTrendData = displayStats?.reservationsTrendData || [12, 19, 15, 25, 22, 30, 28];
  const visitorsTrendData = displayStats?.visitorsTrendData || [850, 920, 1050, 980, 1100, 1180, 1247];
  const trendLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  if (statsLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Overview of your business</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 bg-neutral-900" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-8">
      {/* Header with Gradient */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 rounded-3xl blur-3xl"></div>
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-black text-white">
              Dashboard
            </h1>
            {useMock && (
              <span className="px-3 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Demo Mode
              </span>
            )}
          </div>
          <p className="text-gray-400">Welcome back! Here's what's happening with your business today.</p>
        </div>
      </div>

      {/* Primary Metrics - Reservations Focus */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Reservations"
          value={displayStats?.totalReservations || 0}
          icon={CalendarCheck}
          trend={{ value: displayStats?.reservationsTrend || 0, isPositive: (displayStats?.reservationsTrend || 0) >= 0 }}
          delay={0}
          iconColor="text-cyan-400"
        />
        <MetricCard
          title="Pending Requests"
          value={displayStats?.pendingReservations || 0}
          icon={Clock}
          delay={0.1}
          iconColor="text-amber-400"
        />
        <MetricCard
          title="Unread Messages"
          value={displayStats?.unreadMessages || 0}
          icon={MessageSquare}
          delay={0.2}
          iconColor="text-purple-400"
        />
        <MetricCard
          title="Website Visitors"
          value={displayStats?.websiteVisitors || 0}
          icon={Users}
          trend={{ value: displayStats?.visitorsTrend || 0, isPositive: (displayStats?.visitorsTrend || 0) >= 0 }}
          delay={0.3}
          iconColor="text-emerald-400"
        />
      </div>

      {/* Trend Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TrendChart
          title="Reservations This Week"
          data={reservationsTrendData}
          labels={trendLabels}
          trend={{ value: displayStats?.reservationsTrend || 12.5, isPositive: (displayStats?.reservationsTrend || 0) >= 0 }}
        />
        <TrendChart
          title="Website Traffic"
          data={visitorsTrendData}
          labels={trendLabels}
          trend={{ value: displayStats?.visitorsTrend || 8.3, isPositive: (displayStats?.visitorsTrend || 0) >= 0 }}
        />
      </div>

      {/* Reservations Section */}
      {!reservationsLoading && reservations && (
        <ReservationsSection reservations={reservations} />
      )}

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Conversion Rate */}
        <div className="bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl">
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            </div>
            <span className="text-2xl font-black text-white">
              {displayStats?.conversionRate || 0}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-400">Conversion Rate</h3>
          <p className="text-xs text-gray-500 mt-1">Visitors to reservations</p>
        </div>

        {/* Response Time */}
        <div className="bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <span className="text-2xl font-black text-white">
              {displayStats?.avgResponseTime || '0h'}
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-400">Avg Response Time</h3>
          <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
        </div>

        {/* Monthly Objectives */}
        <div className="bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <Sparkles className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-2xl font-black text-white">
              {displayStats?.objectivesProgress?.completed || 0}/{displayStats?.objectivesProgress?.total || 0}
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-400">Monthly Objectives</h3>
          <p className="text-xs text-gray-500 mt-1">
            {displayStats?.objectivesProgress?.message || 'No objectives set'}
          </p>
        </div>
      </div>
    </div>
  );
}
