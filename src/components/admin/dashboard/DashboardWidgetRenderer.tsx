import { DashboardWidget, DashboardStats, Reservation, Note } from "@/lib/types/admin";
import { motion } from "framer-motion";
import PrimaryMetrics from "./widgets/PrimaryMetrics";
import TrendCharts from "./widgets/TrendCharts";
import ReservationsList from "./widgets/ReservationsList";
import QuickStats from "./widgets/QuickStats";
import PinnedNotes from "./widgets/PinnedNotes";

interface WidgetData {
  stats?: DashboardStats;
  reservations?: Reservation[];
  notes?: Note[];
}

interface DashboardWidgetRendererProps {
  widget: DashboardWidget;
  data: WidgetData;
  index?: number;
}

export default function DashboardWidgetRenderer({ widget, data, index = 0 }: DashboardWidgetRendererProps) {
  // Render appropriate component based on widget ID
  const renderWidget = () => {
    switch (widget.id) {
      case 'primary_metrics':
        if (!data.stats) return null;
        return <PrimaryMetrics stats={data.stats} />;

      case 'trend_charts':
        if (!data.stats) return null;
        return <TrendCharts stats={data.stats} />;

      case 'reservations_list':
        if (!data.reservations) return null;
        return <ReservationsList reservations={data.reservations} />;

      case 'quick_stats':
        if (!data.stats) return null;
        return <QuickStats stats={data.stats} />;

      case 'pinned_notes':
        if (!data.notes || data.notes.length === 0) return null;
        return <PinnedNotes notes={data.notes} />;

      default:
        console.warn(`Unknown widget: ${widget.id}`);
        return null;
    }
  };

  const content = renderWidget();
  if (!content) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      layout
    >
      {content}
    </motion.div>
  );
}
