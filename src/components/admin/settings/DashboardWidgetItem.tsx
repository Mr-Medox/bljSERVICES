import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Eye, EyeOff, BarChart3, TrendingUp, Calendar, Zap, Pin, HelpCircle } from 'lucide-react';
import { DashboardWidget } from '@/lib/types/admin';
import { motion } from 'framer-motion';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DashboardWidgetItemProps {
  widget: DashboardWidget;
  onToggleVisibility: (widgetId: string) => void;
}

const iconMap: Record<string, any> = {
  BarChart3,
  TrendingUp,
  Calendar,
  Zap,
  Pin,
};

export default function DashboardWidgetItem({ widget, onToggleVisibility }: DashboardWidgetItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const IconComponent = iconMap[widget.icon] || BarChart3;

  return (
    <TooltipProvider>
      <motion.div
        ref={setNodeRef}
        style={style}
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className={`
          bg-neutral-900/50 border border-white/10 rounded-xl p-4
          flex items-center gap-4
          hover:border-white/20 transition-all
          ${isDragging ? 'opacity-30 scale-105 shadow-2xl border-cyan-500/50' : ''}
        `}
      >
        {/* Drag Handle */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              {...attributes}
              {...listeners}
              className="cursor-grab active:cursor-grabbing text-gray-500 hover:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded"
              aria-label={`Drag to reorder ${widget.name}`}
            >
              <GripVertical className="w-5 h-5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>Drag to reorder</p>
          </TooltipContent>
        </Tooltip>

        {/* Widget Icon */}
        <motion.div
          animate={{
            scale: widget.isVisible ? 1 : 0.9,
            opacity: widget.isVisible ? 1 : 0.5,
          }}
          transition={{ duration: 0.2 }}
          className={`
            w-10 h-10 rounded-lg flex items-center justify-center
            ${widget.isVisible ? 'bg-gradient-to-br from-cyan-500 to-blue-500' : 'bg-gray-700'}
            transition-all
          `}
        >
          <IconComponent className="w-5 h-5 text-white" />
        </motion.div>

        {/* Widget Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className={`text-sm font-bold ${widget.isVisible ? 'text-white' : 'text-gray-500'}`}>
              {widget.name}
            </h3>
            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  className="text-gray-500 hover:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded"
                  aria-label={`Help for ${widget.name}`}
                >
                  <HelpCircle className="w-3 h-3" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-xs">
                <p className="text-xs">{widget.description}</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <p className="text-xs text-gray-400 truncate">{widget.description}</p>
        </div>

        {/* Order Badge */}
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="w-8 h-8 rounded-full bg-black/50 border border-white/10 flex items-center justify-center">
              <span className="text-xs font-bold text-gray-400">{widget.order}</span>
            </div>
          </TooltipTrigger>
          <TooltipContent side="top">
            <p>Display order</p>
          </TooltipContent>
        </Tooltip>

        {/* Visibility Toggle */}
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.button
              onClick={() => onToggleVisibility(widget.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                p-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500
                ${widget.isVisible 
                  ? 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30' 
                  : 'bg-gray-700/50 text-gray-500 hover:bg-gray-700'
                }
              `}
              aria-label={widget.isVisible ? `Hide ${widget.name}` : `Show ${widget.name}`}
              aria-pressed={widget.isVisible}
            >
              {widget.isVisible ? (
                <Eye className="w-4 h-4" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
            </motion.button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>{widget.isVisible ? 'Hide widget' : 'Show widget'}</p>
          </TooltipContent>
        </Tooltip>
      </motion.div>
    </TooltipProvider>
  );
}
