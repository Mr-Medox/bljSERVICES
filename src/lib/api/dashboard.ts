import { apiClient } from './client';

export interface DashboardStats {
  totalReservations: number;
  pendingReservations: number;
  unreadMessages: number;
  websiteVisitors: number;
  reservationsTrend: number;
  visitorsTrend: number;
  reservationsTrendData: number[];
  visitorsTrendData: number[];
  conversionRate: number;
  avgResponseTime: string;
  avgResponseTimeHours: number;
  objectivesProgress: {
    percentage: number;
    completed: number;
    total: number;
    message: string;
  };
}

export const dashboardApi = {
  /**
   * Get dashboard statistics
   */
  async getStats(): Promise<DashboardStats> {
    const response = await apiClient.get<DashboardStats>('/admin/dashboard/stats');
    return response.data;
  },
};
