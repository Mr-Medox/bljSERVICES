import { apiClient } from './client';
import { Banner } from '@/lib/types/admin';

// Backend format
interface BackendBanner {
  id: string;
  location: string;
  banner_type: string;
  position: number;
  badge_primary_fr?: string | null;
  badge_primary_en?: string | null;
  badge_secondary_fr?: string | null;
  badge_secondary_en?: string | null;
  heading_text_fr?: string | null;
  heading_text_en?: string | null;
  heading_highlight_fr?: string | null;
  heading_highlight_en?: string | null;
  description_fr?: string | null;
  description_en?: string | null;
  message_fr: string;
  message_en: string;
  highlight_fr: string | null;
  highlight_en: string | null;
  cta_fr: string | null;
  cta_en: string | null;
  link_url?: string | null;
  link_text_fr?: string | null;
  link_text_en?: string | null;
  background_color: string;
  text_color: string;
  highlight_color: string;
  dismissible: boolean;
  animation: string;
  start_date: string | null;
  end_date: string | null;
  expiration_date?: string | null;
  show_countdown: boolean;
  countdown_display_type?: string | null;
  icon_type: string;
  custom_icon_url?: string | null;
  active: boolean;
  offer_id?: number | null;
  offer?: any;
  created_at: string;
  updated_at: string;
}

// Transform backend to frontend
function transformBanner(banner: BackendBanner): Banner {
  return {
    id: banner.id,
    location: banner.location as Banner['location'],
    banner_type: banner.banner_type as Banner['banner_type'],
    position: banner.position,
    badge_primary_fr: banner.badge_primary_fr || undefined,
    badge_primary_en: banner.badge_primary_en || undefined,
    badge_secondary_fr: banner.badge_secondary_fr || undefined,
    badge_secondary_en: banner.badge_secondary_en || undefined,
    heading_text_fr: banner.heading_text_fr || undefined,
    heading_text_en: banner.heading_text_en || undefined,
    heading_highlight_fr: banner.heading_highlight_fr || undefined,
    heading_highlight_en: banner.heading_highlight_en || undefined,
    description_fr: banner.description_fr || undefined,
    description_en: banner.description_en || undefined,
    message_fr: banner.message_fr,
    message_en: banner.message_en,
    highlight_fr: banner.highlight_fr || undefined,
    highlight_en: banner.highlight_en || undefined,
    cta_fr: banner.cta_fr || undefined,
    cta_en: banner.cta_en || undefined,
    link_url: banner.link_url || undefined,
    link_text_fr: banner.link_text_fr || undefined,
    link_text_en: banner.link_text_en || undefined,
    background_color: banner.background_color,
    text_color: banner.text_color,
    highlight_color: banner.highlight_color,
    dismissible: banner.dismissible,
    animation: banner.animation as Banner['animation'],
    start_date: banner.start_date || undefined,
    end_date: banner.end_date || undefined,
    expiration_date: banner.expiration_date || undefined,
    show_countdown: banner.show_countdown,
    countdown_display_type: (banner.countdown_display_type || 'timer') as Banner['countdown_display_type'],
    icon_type: banner.icon_type as Banner['icon_type'],
    custom_icon_url: banner.custom_icon_url || undefined,
    active: banner.active,
    created_at: banner.created_at,
    updated_at: banner.updated_at,
    offer_id: banner.offer_id,
    offer: banner.offer,
  };
}

// Transform frontend to backend
function transformToBackend(banner: Partial<Banner>): any {
  const data: any = {};
  
  if (banner.banner_type) data.banner_type = banner.banner_type;
  if (banner.position !== undefined) data.position = banner.position;
  if (banner.badge_primary_fr) data.badge_primary_fr = banner.badge_primary_fr;
  if (banner.badge_primary_en) data.badge_primary_en = banner.badge_primary_en;
  if (banner.badge_secondary_fr) data.badge_secondary_fr = banner.badge_secondary_fr;
  if (banner.badge_secondary_en) data.badge_secondary_en = banner.badge_secondary_en;
  if (banner.heading_text_fr) data.heading_text_fr = banner.heading_text_fr;
  if (banner.heading_text_en) data.heading_text_en = banner.heading_text_en;
  if (banner.heading_highlight_fr) data.heading_highlight_fr = banner.heading_highlight_fr;
  if (banner.heading_highlight_en) data.heading_highlight_en = banner.heading_highlight_en;
  if (banner.description_fr) data.description_fr = banner.description_fr;
  if (banner.description_en) data.description_en = banner.description_en;
  if (banner.message_fr) data.message_fr = banner.message_fr;
  if (banner.message_en) data.message_en = banner.message_en;
  if (banner.highlight_fr) data.highlight_fr = banner.highlight_fr;
  if (banner.highlight_en) data.highlight_en = banner.highlight_en;
  if (banner.cta_fr) data.cta_fr = banner.cta_fr;
  if (banner.cta_en) data.cta_en = banner.cta_en;
  if (banner.link_url) data.link_url = banner.link_url;
  if (banner.link_text_fr) data.link_text_fr = banner.link_text_fr;
  if (banner.link_text_en) data.link_text_en = banner.link_text_en;
  if (banner.background_color) data.background_color = banner.background_color;
  if (banner.text_color) data.text_color = banner.text_color;
  if (banner.highlight_color) data.highlight_color = banner.highlight_color;
  if (banner.dismissible !== undefined) data.dismissible = banner.dismissible;
  if (banner.animation) data.animation = banner.animation;
  if (banner.start_date) data.start_date = banner.start_date;
  if (banner.end_date) data.end_date = banner.end_date;
  if (banner.expiration_date) data.expiration_date = banner.expiration_date;
  if (banner.show_countdown !== undefined) data.show_countdown = banner.show_countdown;
  if (banner.countdown_display_type) data.countdown_display_type = banner.countdown_display_type;
  if (banner.icon_type) data.icon_type = banner.icon_type;
  if (banner.custom_icon_url) data.custom_icon_url = banner.custom_icon_url;
  if (banner.active !== undefined) data.active = banner.active;
  if (banner.offer_id !== undefined) data.offer_id = banner.offer_id;
  
  return data;
}

export const bannersApi = {
  // Get all banners (admin)
  getAll: async (params?: { 
    location?: string;
    banner_type?: string;
    active?: boolean;
    currently_valid?: boolean;
  }): Promise<Banner[]> => {
    const response = await apiClient.get('/banners', { params });
    return response.data.data.map(transformBanner);
  },

  // Get active banners (public)
  getActive: async (params?: { 
    location?: string;
    banner_type?: string;
  }): Promise<Banner[]> => {
    const response = await apiClient.get('/banners/active', { params });
    return response.data.data.map(transformBanner);
  },

  // Get single banner
  getById: async (id: string): Promise<Banner> => {
    const response = await apiClient.get(`/banners/${id}`);
    return transformBanner(response.data.data);
  },

  // Create banner
  create: async (data: Partial<Banner>): Promise<Banner> => {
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

  // Preview banner
  preview: async (data: Partial<Banner>): Promise<Banner> => {
    const backendData = transformToBackend(data);
    const response = await apiClient.post('/banners/preview', backendData);
    return transformBanner(response.data.data);
  },
};
