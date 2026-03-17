import apiClient from './client';
import { ApiResponse, LoginRequest, LoginResponse } from '@/lib/types/api';
import { User } from '@/lib/types/admin';

export const authApi = {
  // Login
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<ApiResponse<LoginResponse>>('/admin/login', credentials);
    return response.data.data;
  },

  // Logout
  logout: async (): Promise<void> => {
    await apiClient.post('/admin/logout');
  },

  // Get current user
  me: async (): Promise<User> => {
    const response = await apiClient.get<ApiResponse<User>>('/admin/me');
    return response.data.data;
  },

  // Update password
  updatePassword: async (data: { current_password: string; new_password: string; new_password_confirmation: string }): Promise<void> => {
    await apiClient.put('/admin/password', data);
  },
};
