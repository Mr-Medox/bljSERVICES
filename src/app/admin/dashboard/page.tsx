"use client";

import { useQuery } from "@tanstack/react-query";
import { Sparkles } from "lucide-react";
import DashboardWidgetRenderer from "@/components/admin/dashboard/DashboardWidgetRenderer";
import { dashboardApi, getDashboardSettings } from "@/lib/api/dashboard";
import { getPinnedNotes } from "@/lib/api/notes";
import { Skeleton } from "@/components/ui/skeleton";
import { mockDashboardStats, mockReservations, isMockMode } from "@/lib/mockData";
import { getDefaultWidgets } from "@/lib/constants/dashboardWidgets";

export default function DashboardPage() {
  const useMock = isMockMode();

  // Load dashboard settings
  const { data: dashboardSettings, isLoading: settingsLoading } = useQuery({
    queryKey: ["dashboard-settings"],
    queryFn: getDashboardSettings,
    enabled: !useMock,
  });

  // Load dashboard data
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: dashboardApi.getStats,
    enabled: !useMock,
  });

  const { data: reservations } = useQuery({
    queryKey: ["dashboard-reservations"],
    queryFn: async () => {
      if (useMock) return mockReservations;
      
      const { getReservations } = await import('@/lib/api/reservations');
      const allReservations = await getReservations();
      
      return allReservations
        .filter(r => r.status !== 'archived')
        .slice(0, 6);
    },
  });

  const { data: pinnedNotes } = useQuery({
    queryKey: ["dashboard-pinned-notes"],
    queryFn: getPinnedNotes,
    enabled: !useMock,
  });

  // Use mock data if in mock mode, otherwise use API data
  const displayStats = useMock ? mockDashboardStats : stats;

  // Get visible widgets sorted by order
  const visibleWidgets = useMock 
    ? getDefaultWidgets().map(w => ({ ...w, isVisible: w.defaultVisible, order: w.defaultOrder }))
    : dashboardSettings?.widgets
        .filter(w => w.isVisible)
        .sort((a, b) => a.order - b.order) || getDefaultWidgets().map(w => ({ ...w, isVisible: w.defaultVisible, order: w.defaultOrder }));

  // Prepare widget data
  const widgetData = {
    stats: displayStats,
    reservations: reservations,
    notes: pinnedNotes,
  };

  const isLoading = statsLoading || settingsLoading;

  if (isLoading) {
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

      {/* Dynamic Widgets */}
      {visibleWidgets.map((widget, index) => (
        <DashboardWidgetRenderer
          key={widget.id}
          widget={widget}
          data={widgetData}
          index={index}
        />
      ))}
    </div>
  );
}
