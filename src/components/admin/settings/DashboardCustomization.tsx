"use client";

import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverlay,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import type { DropAnimation } from '@dnd-kit/core';
import { restrictToParentElement } from '@dnd-kit/modifiers';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Button } from '@/components/ui/button';
import { getDashboardSettings, updateDashboardSettings, resetDashboardSettings } from '@/lib/api/dashboard';
import { DashboardWidget } from '@/lib/types/admin';
import DashboardWidgetItem from './DashboardWidgetItem';
import { RotateCcw, Save, HelpCircle, Eye, Layout, GripVertical, BarChart3, TrendingUp, Calendar, Zap, Pin } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function DashboardCustomization() {
  const queryClient = useQueryClient();
  const [widgets, setWidgets] = useState<DashboardWidget[]>([]);
  const [hasChanges, setHasChanges] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  // Fetch dashboard settings
  const { data: dashboardSettings, isLoading } = useQuery({
    queryKey: ['dashboard-settings'],
    queryFn: getDashboardSettings,
  });

  // Initialize local state when data loads
  useEffect(() => {
    if (dashboardSettings?.widgets) {
      setWidgets(dashboardSettings.widgets.sort((a, b) => a.order - b.order));
      setHasChanges(false);
    }
  }, [dashboardSettings]);

  // Update mutation with optimistic updates
  const updateMutation = useMutation({
    mutationFn: updateDashboardSettings,
    onMutate: async () => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['dashboard-settings'] });
      
      // Snapshot previous value
      const previousSettings = queryClient.getQueryData(['dashboard-settings']);
      
      // Optimistically update
      queryClient.setQueryData(['dashboard-settings'], (old: any) => ({
        ...old,
        widgets: widgets,
      }));
      
      return { previousSettings };
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['dashboard-settings'], data);
      // Invalidate dashboard data to refresh
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      setHasChanges(false);
      toast.success('Dashboard settings saved successfully!', {
        description: 'Your changes are now live on the dashboard.',
      });
    },
    onError: (error: any, _variables, context) => {
      // Rollback on error
      if (context?.previousSettings) {
        queryClient.setQueryData(['dashboard-settings'], context.previousSettings);
      }
      toast.error('Failed to save settings', {
        description: error.response?.data?.message || 'Please try again.',
      });
    },
  });

  // Reset mutation
  const resetMutation = useMutation({
    mutationFn: resetDashboardSettings,
    onSuccess: (data) => {
      queryClient.setQueryData(['dashboard-settings'], data);
      setWidgets(data.widgets.sort((a, b) => a.order - b.order));
      setHasChanges(false);
      toast.success('Dashboard settings reset to default!', {
        description: 'All widgets are now visible in their original order.',
      });
    },
    onError: (error: any) => {
      toast.error('Failed to reset settings', {
        description: error.response?.data?.message || 'Please try again.',
      });
    },
  });

  // Drag & drop sensors with keyboard support
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Handle drag start
  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  // Handle drag end
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (over && active.id !== over.id) {
      setWidgets((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        
        const newItems = arrayMove(items, oldIndex, newIndex);
        
        // Update order positions
        return newItems.map((item, index) => ({
          ...item,
          order: index + 1,
        }));
      });
      setHasChanges(true);
      
      // Announce to screen readers
      const widget = widgets.find(w => w.id === active.id);
      if (widget) {
        toast.info(`${widget.name} moved`, {
          description: 'Widget order updated',
        });
      }
    }
  };

  // Toggle widget visibility with validation
  const handleToggleVisibility = (widgetId: string) => {
    setWidgets((items) => {
      const newItems = items.map((item) =>
        item.id === widgetId ? { ...item, isVisible: !item.isVisible } : item
      );
      
      // Validate: at least one widget must be visible
      const visibleCount = newItems.filter(w => w.isVisible).length;
      if (visibleCount === 0) {
        toast.error('Cannot hide all widgets', {
          description: 'At least one widget must remain visible on your dashboard.',
        });
        return items;
      }
      
      const widget = items.find(w => w.id === widgetId);
      if (widget) {
        toast.info(
          widget.isVisible ? `${widget.name} hidden` : `${widget.name} shown`,
          { description: 'Remember to save your changes' }
        );
      }
      
      return newItems;
    });
    setHasChanges(true);
  };

  // Save changes
  const handleSave = () => {
    const payload = {
      widgets: widgets.map((w) => ({
        widget_id: w.id,
        is_visible: w.isVisible,
        order_position: w.order,
        settings: w.settings,
      })),
    };
    
    updateMutation.mutate(payload);
  };

  // Reset to default with confirmation
  const handleReset = () => {
    if (confirm('Are you sure you want to reset to default dashboard layout? This will restore all widgets to their original order and visibility.')) {
      resetMutation.mutate();
    }
  };

  const activeWidget = activeId ? widgets.find(w => w.id === activeId) : null;

  // Icon mapping for drag overlay
  const iconMap: Record<string, any> = {
    BarChart3,
    TrendingUp,
    Calendar,
    Zap,
    Pin,
  };

  // Configure drop animation for smooth cursor-aligned dragging
  const dropAnimation: DropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
      styles: {
        active: {
          opacity: '0.5',
        },
      },
    }),
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-neutral-900/50 border border-white/10 rounded-xl p-4 h-20 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header with Help */}
      <div className="mb-4 flex items-start justify-between gap-4">
        <p className="text-sm text-gray-400">
          Customize your dashboard by showing/hiding widgets and reordering them
        </p>
        <Dialog open={showHelp} onOpenChange={setShowHelp}>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="bg-transparent border-white/10 text-white hover:bg-white/5 shrink-0"
            >
              <HelpCircle className="w-4 h-4 mr-2" />
              Help
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-neutral-900 border-white/10 text-white">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Layout className="w-5 h-5 text-cyan-400" />
                Dashboard Customization Guide
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Learn how to personalize your dashboard layout
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold text-white mb-2">Reordering Widgets</h4>
                <p className="text-gray-400">
                  Click and drag the grip icon (⋮⋮) to reorder widgets. You can also use keyboard navigation:
                  press Space to pick up a widget, then use Arrow keys to move it, and Space again to drop it.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Show/Hide Widgets</h4>
                <p className="text-gray-400">
                  Click the eye icon to toggle widget visibility. Hidden widgets won't appear on your dashboard.
                  At least one widget must remain visible.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Saving Changes</h4>
                <p className="text-gray-400">
                  Click "Save Changes" to apply your customization. Use "Reset" to restore the default layout.
                </p>
              </div>
              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3">
                <p className="text-cyan-400 text-xs">
                  💡 Tip: Hover over any element to see helpful tooltips!
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Preview Section */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        className="bg-black/30 border border-white/5 rounded-xl p-4 mb-4"
      >
        <div className="flex items-center gap-2 mb-3">
          <Eye className="w-4 h-4 text-cyan-400" />
          <h4 className="text-sm font-semibold text-white">Dashboard Preview</h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {widgets
            .filter(w => w.isVisible)
            .sort((a, b) => a.order - b.order)
            .map((widget, index) => (
              <motion.div
                key={widget.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg px-3 py-2 flex items-center gap-2"
              >
                <span className="text-xs font-bold text-cyan-400">{index + 1}</span>
                <span className="text-xs text-white">{widget.name}</span>
              </motion.div>
            ))}
        </div>
        {widgets.filter(w => w.isVisible).length === 0 && (
          <p className="text-xs text-gray-500 text-center py-2">No visible widgets</p>
        )}
      </motion.div>

      {/* Widget List */}
      <div className="relative">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          modifiers={[restrictToParentElement]}
        >
          <SortableContext
            items={widgets.map(w => w.id)}
            strategy={verticalListSortingStrategy}
          >
            <AnimatePresence>
              <div className="space-y-3" role="list" aria-label="Dashboard widgets">
                {widgets.map((widget) => (
                  <DashboardWidgetItem
                    key={widget.id}
                    widget={widget}
                    onToggleVisibility={handleToggleVisibility}
                  />
                ))}
              </div>
            </AnimatePresence>
          </SortableContext>
          
          <DragOverlay dropAnimation={dropAnimation}>
            {activeWidget ? (
              <div className="bg-neutral-900 border-2 border-cyan-500 rounded-xl p-4 shadow-2xl cursor-grabbing flex items-center gap-4">
                {/* Drag Handle - Match original */}
                <div className="text-gray-300">
                  <GripVertical className="w-5 h-5" />
                </div>

                {/* Widget Icon - Match original */}
                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center
                  ${activeWidget.isVisible ? 'bg-gradient-to-br from-cyan-500 to-blue-500' : 'bg-gray-700'}
                `}>
                  {(() => {
                    const IconComponent = iconMap[activeWidget.icon] || BarChart3;
                    return <IconComponent className="w-5 h-5 text-white" />;
                  })()}
                </div>

                {/* Widget Info - Match original */}
                <div className="flex-1 min-w-0">
                  <h3 className={`text-sm font-bold ${activeWidget.isVisible ? 'text-white' : 'text-gray-500'}`}>
                    {activeWidget.name}
                  </h3>
                  <p className="text-xs text-gray-400 truncate">{activeWidget.description}</p>
                </div>

                {/* Order Badge - Match original */}
                <div className="w-8 h-8 rounded-full bg-black/50 border border-white/10 flex items-center justify-center">
                  <span className="text-xs font-bold text-gray-400">{activeWidget.order}</span>
                </div>

                {/* Visibility Toggle - Match original */}
                <div className={`
                  p-2 rounded-lg
                  ${activeWidget.isVisible 
                    ? 'bg-cyan-500/20 text-cyan-400' 
                    : 'bg-gray-700/50 text-gray-500'
                  }
                `}>
                  <Eye className="w-4 h-4" />
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex gap-3 pt-4"
      >
        <Button
          onClick={handleSave}
          disabled={!hasChanges || updateMutation.isPending}
          className="flex-1 bg-white text-black hover:bg-gray-200 h-10 disabled:opacity-50"
        >
          <Save className="w-4 h-4 mr-2" />
          {updateMutation.isPending ? 'Saving...' : hasChanges ? 'Save Changes' : 'No Changes'}
        </Button>
        <Button
          onClick={handleReset}
          disabled={resetMutation.isPending}
          variant="outline"
          className="bg-transparent border-white/10 text-white hover:bg-white/5 h-10"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </motion.div>

      {/* Unsaved Changes Warning */}
      <AnimatePresence>
        {hasChanges && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3 text-center"
          >
            <p className="text-xs text-amber-400">
              You have unsaved changes. Don't forget to save!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
