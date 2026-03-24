import { apiClient } from './client';
import { Offer } from '@/lib/types/admin';

// Backend format
interface BackendOffer {
  id: string;
  title_fr: string;
  title_en: string;
  description_fr: string;
  description_en: string;
  discount_type: string;
  discount_value: string;
  scope: string;
  target_ids: string[] | null;
  start_date: string | null;
  end_date: string | null;
  timezone: string;
  show_top_banner: boolean;
  show_pricing_banner: boolean;
  badge_text_fr: string | null;
  badge_text_en: string | null;
  badge_color: string | null;
  active: boolean;
  priority: number;
  created_at: string;
  updated_at: string;
}

// Transform backend to frontend
function transformOffer(offer: BackendOffer): Offer {
  return {
    id: offer.id,
    title: {
      fr: offer.title_fr,
      en: offer.title_en,
    },
    description: {
      fr: offer.description_fr,
      en: offer.description_en,
    },
    discountType: offer.discount_type as Offer['discountType'],
    discountValue: parseFloat(offer.discount_value),
    scope: offer.scope as Offer['scope'],
    targetIds: offer.target_ids || [],
    startDate: offer.start_date || undefined,
    endDate: offer.end_date || undefined,
    validUntil: offer.end_date || '',
    timezone: offer.timezone,
    showTopBanner: offer.show_top_banner,
    showPricingBanner: offer.show_pricing_banner,
    badgeText: offer.badge_text_fr || offer.badge_text_en ? {
      fr: offer.badge_text_fr || '',
      en: offer.badge_text_en || '',
    } : undefined,
    badgeColor: offer.badge_color || undefined,
    active: offer.active,
    priority: offer.priority,
    createdAt: offer.created_at,
    updatedAt: offer.updated_at,
  };
}

// Transform frontend to backend
function transformToBackend(offer: Partial<Offer>): any {
  const data: any = {};
  
  if (offer.title) {
    data.title_fr = offer.title.fr;
    data.title_en = offer.title.en;
  }
  if (offer.description) {
    data.description_fr = offer.description.fr;
    data.description_en = offer.description.en;
  }
  if (offer.discountType) data.discount_type = offer.discountType;
  if (offer.discountValue !== undefined) data.discount_value = offer.discountValue;
  if (offer.scope) data.scope = offer.scope;
  if (offer.targetIds !== undefined) data.target_ids = offer.targetIds;
  if (offer.startDate !== undefined) data.start_date = offer.startDate;
  if (offer.endDate !== undefined) data.end_date = offer.endDate;
  if (offer.timezone) data.timezone = offer.timezone;
  if (offer.showTopBanner !== undefined) data.show_top_banner = offer.showTopBanner;
  if (offer.showPricingBanner !== undefined) data.show_pricing_banner = offer.showPricingBanner;
  if (offer.badgeText) {
    data.badge_text_fr = offer.badgeText.fr;
    data.badge_text_en = offer.badgeText.en;
  }
  if (offer.badgeColor !== undefined) data.badge_color = offer.badgeColor;
  if (offer.active !== undefined) data.active = offer.active;
  if (offer.priority !== undefined) data.priority = offer.priority;
  
  return data;
}

export const offersApi = {
  // Get all offers (admin)
  getAll: async (params?: { 
    active?: boolean;
    scope?: string;
    currently_valid?: boolean;
  }): Promise<Offer[]> => {
    const response = await apiClient.get('/offers', { params });
    return response.data.data.map(transformOffer);
  },

  // Get active offers (public)
  getActive: async (): Promise<Offer[]> => {
    const response = await apiClient.get('/offers/active');
    return response.data.data.map(transformOffer);
  },

  // Get single offer
  getById: async (id: string): Promise<Offer> => {
    const response = await apiClient.get(`/offers/${id}`);
    return transformOffer(response.data.data);
  },

  // Create offer
  create: async (data: Omit<Offer, 'id' | 'createdAt' | 'updatedAt'>): Promise<Offer> => {
    const backendData = transformToBackend(data);
    const response = await apiClient.post('/offers', backendData);
    return transformOffer(response.data.data);
  },

  // Update offer
  update: async (id: string, data: Partial<Offer>): Promise<Offer> => {
    const backendData = transformToBackend(data);
    const response = await apiClient.put(`/offers/${id}`, backendData);
    return transformOffer(response.data.data);
  },

  // Delete offer
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/offers/${id}`);
  },
};
