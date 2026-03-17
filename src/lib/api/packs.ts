import apiClient from './client';
import { ApiResponse } from '@/lib/types/api';
import { Pack, Offer } from '@/lib/types/admin';

export const packsApi = {
  // Get all packs
  getAll: async (): Promise<Pack[]> => {
    const response = await apiClient.get<ApiResponse<Pack[]>>('/admin/packs');
    return response.data.data;
  },

  // Get single pack
  getById: async (id: string): Promise<Pack> => {
    const response = await apiClient.get<ApiResponse<Pack>>(`/admin/packs/${id}`);
    return response.data.data;
  },

  // Create pack
  create: async (data: Partial<Pack>): Promise<Pack> => {
    const response = await apiClient.post<ApiResponse<Pack>>('/admin/packs', data);
    return response.data.data;
  },

  // Update pack
  update: async (id: string, data: Partial<Pack>): Promise<Pack> => {
    const response = await apiClient.put<ApiResponse<Pack>>(`/admin/packs/${id}`, data);
    return response.data.data;
  },

  // Delete pack
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/admin/packs/${id}`);
  },
};

export const offersApi = {
  // Get all offers
  getAll: async (): Promise<Offer[]> => {
    const response = await apiClient.get<ApiResponse<Offer[]>>('/admin/offers');
    return response.data.data;
  },

  // Create offer
  create: async (data: Partial<Offer>): Promise<Offer> => {
    const response = await apiClient.post<ApiResponse<Offer>>('/admin/offers', data);
    return response.data.data;
  },

  // Update offer
  update: async (id: string, data: Partial<Offer>): Promise<Offer> => {
    const response = await apiClient.put<ApiResponse<Offer>>(`/admin/offers/${id}`, data);
    return response.data.data;
  },

  // Delete offer
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/admin/offers/${id}`);
  },
};
