import apiClient from './client';
import { ApiResponse } from '@/lib/types/api';
import { DashboardStats } from '@/lib/types/admin';

export const dashboardApi = {
  // Get dashboard stats
  getStats: async (): Promise<DashboardStats> => {
    const response = await apiClient.get<ApiResponse<DashboardStats>>('/admin/dashboard/stats');
    return response.data.data;
  },
};
