import apiClient from './client';
import { Project } from '../types/admin';

export interface ProjectFilters {
  search?: string;
  featured?: boolean;
  published?: boolean;
  type?: string;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
  per_page?: number;
  page?: number;
}

export interface ProjectFormData {
  title: string;
  category_fr: string;
  category_en: string;
  type: 'website' | 'e-commerce' | 'app' | 'other';
  deployment_type?: 'offline' | 'online';
  description_fr?: string;
  description_en?: string;
  url?: string;
  featured?: boolean;
  published?: boolean;
  order?: number;
  image?: File;
  zip_file?: File;
}

export const projectsApi = {
  /**
   * Get all projects with filters
   */
  async getAll(filters?: ProjectFilters) {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, String(value));
        }
      });
    }

    const response = await apiClient.get(`/projects?${params.toString()}`);
    return response.data;
  },

  /**
   * Get single project by ID
   */
  async getById(id: string) {
    const response = await apiClient.get(`/projects/${id}`);
    return response.data;
  },

  /**
   * Create new project
   */
  async create(data: ProjectFormData) {
    const formData = new FormData();
    
    // Add text fields
    formData.append('title', data.title);
    formData.append('category_fr', data.category_fr);
    formData.append('category_en', data.category_en);
    formData.append('type', data.type);
    formData.append('deployment_type', data.deployment_type || 'offline');
    
    if (data.description_fr) formData.append('description_fr', data.description_fr);
    if (data.description_en) formData.append('description_en', data.description_en);
    if (data.url) formData.append('url', data.url);
    
    formData.append('featured', data.featured ? '1' : '0');
    formData.append('published', data.published !== false ? '1' : '0');
    formData.append('order', String(data.order || 0));

    // Add files
    if (data.image) {
      formData.append('image', data.image);
    }
    
    if (data.zip_file) {
      formData.append('zip_file', data.zip_file);
    }

    const response = await apiClient.post('/projects', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  /**
   * Update existing project
   */
  async update(id: string, data: Partial<ProjectFormData>) {
    const formData = new FormData();
    formData.append('_method', 'PUT');
    
    // Add text fields
    if (data.title) formData.append('title', data.title);
    if (data.category_fr) formData.append('category_fr', data.category_fr);
    if (data.category_en) formData.append('category_en', data.category_en);
    if (data.type) formData.append('type', data.type);
    if (data.deployment_type) formData.append('deployment_type', data.deployment_type);
    if (data.description_fr !== undefined) formData.append('description_fr', data.description_fr);
    if (data.description_en !== undefined) formData.append('description_en', data.description_en);
    if (data.url !== undefined) formData.append('url', data.url || '');
    if (data.featured !== undefined) formData.append('featured', data.featured ? '1' : '0');
    if (data.published !== undefined) formData.append('published', data.published ? '1' : '0');
    if (data.order !== undefined) formData.append('order', String(data.order));

    // Add files
    if (data.image) {
      formData.append('image', data.image);
    }
    
    if (data.zip_file) {
      formData.append('zip_file', data.zip_file);
    }

    const response = await apiClient.post(`/projects/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  /**
   * Delete project
   */
  async delete(id: string) {
    const response = await apiClient.delete(`/projects/${id}`);
    return response.data;
  },

  /**
   * Toggle featured status
   */
  async toggleFeatured(id: string) {
    const response = await apiClient.patch(`/projects/${id}/toggle-featured`);
    return response.data;
  },

  /**
   * Toggle published status
   */
  async togglePublished(id: string) {
    const response = await apiClient.patch(`/projects/${id}/toggle-published`);
    return response.data;
  },
};
