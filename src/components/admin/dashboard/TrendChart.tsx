"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TrendChartProps {
  title: string;
  data: number[];
  labels: string[];
  trend: {
    value: number;
    isPositive: boolean;
  };
}

export default function TrendChart({ title, data, labels, trend }: TrendChartProps) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  return (
    <div className="bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <div className={`flex items-center gap-1 text-sm font-medium ${
          trend.isPositive ? 'text-emerald-400' : 'text-red-400'
        }`}>
          {trend.isPositive ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span>{trend.value}%</span>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-32 flex items-end gap-2">
        {data.map((value, index) => {
          const height = ((value - min) / range) * 100;
          return (
            <motion.div
              key={index}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex-1 bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-lg relative group cursor-pointer"
              style={{ minHeight: '8px' }}
            >
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-black/90 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {value}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Labels */}
      <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
        {labels.map((label, index) => (
          <span key={index}>{label}</span>
        ))}
      </div>
    </div>
  );
}
