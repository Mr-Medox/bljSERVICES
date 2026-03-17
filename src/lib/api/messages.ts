import apiClient from './client';
import { ApiResponse, PaginatedResponse } from '@/lib/types/api';
import { Message } from '@/lib/types/admin';

export const messagesApi = {
  // Get all messages
  getAll: async (params?: { page?: number; per_page?: number; status?: string }) => {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Message>>>('/admin/messages', { params });
    return response.data.data;
  },

  // Get single message
  getById: async (id: string): Promise<Message> => {
    const response = await apiClient.get<ApiResponse<Message>>(`/admin/messages/${id}`);
    return response.data.data;
  },

  // Update message status
  updateStatus: async (id: string, status: Message['status']): Promise<Message> => {
    const response = await apiClient.put<ApiResponse<Message>>(`/admin/messages/${id}`, { status });
    return response.data.data;
  },

  // Delete message
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/admin/messages/${id}`);
  },
};
