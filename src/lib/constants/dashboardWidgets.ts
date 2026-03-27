// Dashboard Widget Registry
// Central configuration for all available dashboard widgets

export interface WidgetDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  defaultVisible: boolean;
  defaultOrder: number;
}

export const DASHBOARD_WIDGETS: Record<string, WidgetDefinition> = {
  primary_metrics: {
    id: 'primary_metrics',
    name: 'Primary Metrics',
    description: '4 key business metrics (Reservations, Pending, Messages, Visitors)',
    icon: 'BarChart3',
    defaultVisible: true,
    defaultOrder: 1,
  },
  trend_charts: {
    id: 'trend_charts',
    name: 'Trend Charts',
    description: 'Weekly trends for reservations and traffic',
    icon: 'TrendingUp',
    defaultVisible: true,
    defaultOrder: 2,
  },
  reservations_list: {
    id: 'reservations_list',
    name: 'Recent Reservations',
    description: 'Last 6 non-archived reservations',
    icon: 'Calendar',
    defaultVisible: true,
    defaultOrder: 3,
  },
  quick_stats: {
    id: 'quick_stats',
    name: 'Quick Stats',
    description: 'Conversion rate, response time, objectives progress',
    icon: 'Zap',
    defaultVisible: true,
    defaultOrder: 4,
  },
  pinned_notes: {
    id: 'pinned_notes',
    name: 'Pinned Notes',
    description: 'Up to 5 pinned notes for quick access',
    icon: 'Pin',
    defaultVisible: true,
    defaultOrder: 5,
  },
};

// Helper to get widget definition by ID
export function getWidgetDefinition(widgetId: string): WidgetDefinition | undefined {
  return DASHBOARD_WIDGETS[widgetId];
}

// Get all widget IDs
export function getAllWidgetIds(): string[] {
  return Object.keys(DASHBOARD_WIDGETS);
}

// Get default widget configuration
export function getDefaultWidgets(): WidgetDefinition[] {
  return Object.values(DASHBOARD_WIDGETS).sort((a, b) => a.defaultOrder - b.defaultOrder);
}
