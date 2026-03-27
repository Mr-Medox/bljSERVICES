import { CheckCircle2, TrendingUp, Sparkles } from "lucide-react";
import { DashboardStats } from "@/lib/types/admin";

interface QuickStatsProps {
  stats: DashboardStats;
}

export default function QuickStats({ stats }: QuickStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Conversion Rate */}
      <div className="bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-emerald-500/10 rounded-xl">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
          </div>
          <span className="text-2xl font-black text-white">
            {stats.conversionRate || 0}%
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
            {stats.avgResponseTime || '0h'}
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
            {stats.objectivesProgress?.completed || 0}/{stats.objectivesProgress?.total || 0}
          </span>
        </div>
        <h3 className="text-sm font-medium text-gray-400">Monthly Objectives</h3>
        <p className="text-xs text-gray-500 mt-1">
          {stats.objectivesProgress?.message || 'No objectives set'}
        </p>
      </div>
    </div>
  );
}
