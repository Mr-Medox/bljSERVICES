import { apiClient } from './client';
import { Banner } from '@/lib/types/admin';

// Backend format
interface BackendBanner {
  id: string;
  location: string;
  message_fr: string;
  message_en: string;
  highlight_fr: string | null;
  highlight_en: string | null;
  cta_fr: string | null;
  cta_en: string | null;
  background_color: string;
  text_color: string;
  highlight_color: string;
  dismissible: boolean;
  animation: string;
  start_date: string | null;
  end_date: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

// Transform backend to frontend
function transformBanner(banner: BackendBanner): Banner {
  return {
    id: banner.id,
    location: banner.location as Banner['location'],
    content: {
      fr: {
        message: banner.message_fr,
        highlight: banner.highlight_fr || '',
        cta: banner.cta_fr || '',
      },
      en: {
        message: banner.message_en,
        highlight: banner.highlight_en || '',
        cta: banner.cta_en || '',
      },
    },
    styling: {
      backgroundColor: banner.background_color,
      textColor: banner.text_color,
      highlightColor: banner.highlight_color,
    },
    behavior: {
      dismissible: banner.dismissible,
      animation: banner.animation as Banner['behavior']['animation'],
    },
    schedule: {
      startDate: banner.start_date || '',
      endDate: banner.end_date || '',
    },
    active: banner.active,
    createdAt: banner.created_at,
    updatedAt: banner.updated_at,
  };
}

// Transform frontend to backend
function transformToBackend(banner: Partial<Banner>): any {
  const data: any = {};
  
  if (banner.location) data.location = banner.location;
  if (banner.content) {
    data.message_fr = banner.content.fr.message;
    data.message_en = banner.content.en.message;
    data.highlight_fr = banner.content.fr.highlight || null;
    data.highlight_en = banner.content.en.highlight || null;
    data.cta_fr = banner.content.fr.cta || null;
    data.cta_en = banner.content.en.cta || null;
  }
  if (banner.styling) {
    data.background_color = banner.styling.backgroundColor;
    data.text_color = banner.styling.textColor;
    data.highlight_color = banner.styling.highlightColor;
  }
  if (banner.behavior) {
    data.dismissible = banner.behavior.dismissible;
    data.animation = banner.behavior.animation;
  }
  if (banner.schedule) {
    data.start_date = banner.schedule.startDate || null;
    data.end_date = banner.schedule.endDate || null;
  }
  if (banner.active !== undefined) data.active = banner.active;
  
  return data;
}

export const bannersApi = {
  // Get all banners (admin)
  getAll: async (params?: { 
    location?: string;
    active?: boolean;
    currently_valid?: boolean;
  }): Promise<Banner[]> => {
    const response = await apiClient.get('/banners', { params });
    return response.data.data.map(transformBanner);
  },

  // Get active banners (public)
  getActive: async (params?: { location?: string }): Promise<Banner[]> => {
    const response = await apiClient.get('/banners/active', { params });
    return response.data.data.map(transformBanner);
  },

  // Get single banner
  getById: async (id: string): Promise<Banner> => {
    const response = await apiClient.get(`/banners/${id}`);
    return transformBanner(response.data.data);
  },

  // Create banner
  create: async (data: Omit<Banner, 'id' | 'createdAt' | 'updatedAt'>): Promise<Banner> => {
    const backendData = transformToBackend(data);
    const response = await apiClient.post('/banners', backendData);
    return transformBanner(response.data.data);
  },

  // Update banner
  update: async (id: string, data: Partial<Banner>): Promise<Banner> => {
    const backendData = transformToBackend(data);
    const response = await apiClient.put(`/banners/${id}`, backendData);
    return transformBanner(response.data.data);
  },

  // Delete banner
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/banners/${id}`);
  },
};
