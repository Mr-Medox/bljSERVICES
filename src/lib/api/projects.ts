import apiClient from './client';
import { ApiResponse, PaginatedResponse } from '@/lib/types/api';
import { Project } from '@/lib/types/admin';

export const projectsApi = {
  // Get all projects
  getAll: async (params?: { page?: number; per_page?: number; type?: string; search?: string }) => {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Project>>>('/admin/projects', { params });
    return response.data.data;
  },

  // Get single project
  getById: async (id: string): Promise<Project> => {
    const response = await apiClient.get<ApiResponse<Project>>(`/admin/projects/${id}`);
    return response.data.data;
  },

  // Create project
  create: async (data: Partial<Project>): Promise<Project> => {
    const response = await apiClient.post<ApiResponse<Project>>('/admin/projects', data);
    return response.data.data;
  },

  // Update project
  update: async (id: string, data: Partial<Project>): Promise<Project> => {
    const response = await apiClient.put<ApiResponse<Project>>(`/admin/projects/${id}`, data);
    return response.data.data;
  },

  // Delete project
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/admin/projects/${id}`);
  },

  // Upload image
  uploadImage: async (id: string, file: File): Promise<{ url: string }> => {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await apiClient.post<ApiResponse<{ url: string }>>(`/admin/projects/${id}/image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  },
};
