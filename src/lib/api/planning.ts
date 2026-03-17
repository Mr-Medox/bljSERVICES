import apiClient from './client';
import { ApiResponse } from '@/lib/types/api';
import { Event } from '@/lib/types/admin';

export const planningApi = {
  // Get all events
  getAll: async (params?: { start_date?: string; end_date?: string }): Promise<Event[]> => {
    const response = await apiClient.get<ApiResponse<Event[]>>('/admin/events', { params });
    return response.data.data;
  },

  // Get single event
  getById: async (id: string): Promise<Event> => {
    const response = await apiClient.get<ApiResponse<Event>>(`/admin/events/${id}`);
    return response.data.data;
  },

  // Create event
  create: async (data: Partial<Event>): Promise<Event> => {
    const response = await apiClient.post<ApiResponse<Event>>('/admin/events', data);
    return response.data.data;
  },

  // Update event
  update: async (id: string, data: Partial<Event>): Promise<Event> => {
    const response = await apiClient.put<ApiResponse<Event>>(`/admin/events/${id}`, data);
    return response.data.data;
  },

  // Delete event
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/admin/events/${id}`);
  },
};
