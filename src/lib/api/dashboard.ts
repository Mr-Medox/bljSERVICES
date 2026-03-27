import { authApiClient } from './client';
import { DashboardSettings, DashboardWidget, UpdateDashboardSettingsRequest, DashboardStats } from '../types/admin';
import { DASHBOARD_WIDGETS } from '../constants/dashboardWidgets';

// Transform backend response to frontend format
function transformWidget(data: any): DashboardWidget {
  const widgetDef = DASHBOARD_WIDGETS[data.widget_id];
  
  return {
    id: data.widget_id,
    name: widgetDef?.name || data.widget_id,
    description: widgetDef?.description || '',
    icon: widgetDef?.icon || 'Box',
    isVisible: data.is_visible ?? true,
    order: data.order_position ?? 0,
    settings: data.settings || undefined,
  };
}

/**
 * Get dashboard statistics
 */
export async function getStats(): Promise<DashboardStats> {
  const response = await authApiClient.get('/admin/dashboard/stats');
  return response.data;
}

// Export as dashboardApi for backward compatibility
export const dashboardApi = {
  getStats,
};

/**
 * Get user's dashboard settings
 */
export async function getDashboardSettings(): Promise<DashboardSettings> {
  const response = await authApiClient.get('/dashboard/settings');
  
  return {
    widgets: response.data.widgets.map(transformWidget),
  };
}

/**
 * Update user's dashboard settings
 */
export async function updateDashboardSettings(
  data: UpdateDashboardSettingsRequest
): Promise<DashboardSettings> {
  const response = await authApiClient.put('/dashboard/settings', data);
  
  return {
    widgets: response.data.widgets.map(transformWidget),
  };
}

/**
 * Reset user's dashboard settings to default
 */
export async function resetDashboardSettings(): Promise<DashboardSettings> {
  const response = await authApiClient.post('/dashboard/settings/reset');
  
  return {
    widgets: response.data.widgets.map(transformWidget),
  };
}
