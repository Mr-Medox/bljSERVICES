import { apiClient } from './client';
import { Pack, PackPlan } from '@/lib/types/admin';

// Backend format
interface BackendPack {
  id: string;
  service_category: string;
  web_type: string | null;
  title_fr: string;
  title_en: string;
  active: boolean;
  created_at: string;
  updated_at: string;
  plans: BackendPackPlan[];
}

interface BackendPackPlan {
  id: string;
  pack_id: string;
  name: string;
  price: string;
  price_prefix: string | null;
  original_price: string;
  promo_price: string | null;
  discount_percentage: string | null;
  is_promo: boolean;
  target_fr: string;
  target_en: string;
  features_fr: string[];
  features_en: string[];
  order: number;
  created_at: string;
  updated_at: string;
}

// Transform backend to frontend
function transformPack(pack: BackendPack): Pack {
  return {
    id: pack.id,
    serviceCategory: pack.service_category as Pack['serviceCategory'],
    webType: pack.web_type as Pack['webType'],
    title: {
      fr: pack.title_fr,
      en: pack.title_en,
    },
    plans: pack.plans.map(transformPlan),
    active: pack.active,
    createdAt: pack.created_at,
    updatedAt: pack.updated_at,
  };
}

function transformPlan(plan: BackendPackPlan): PackPlan {
  return {
    id: parseInt(plan.id),
    name: plan.name,
    price: plan.price,
    originalPrice: plan.original_price ?? plan.price,
    promoPrice: plan.promo_price || undefined,
    discountPercentage: plan.discount_percentage || undefined,
    isPromo: plan.is_promo,
    prefix: plan.price_prefix || undefined,
    target: {
      fr: plan.target_fr,
      en: plan.target_en,
    },
    features: {
      fr: plan.features_fr,
      en: plan.features_en,
    },
  };
}

// Transform frontend to backend
function transformToBackend(pack: Partial<Pack>): any {
  const data: any = {};
  
  if (pack.serviceCategory) data.service_category = pack.serviceCategory;
  if (pack.webType !== undefined) data.web_type = pack.webType;
  if (pack.title) {
    data.title_fr = pack.title.fr;
    data.title_en = pack.title.en;
  }
  if (pack.active !== undefined) data.active = pack.active;
  if (pack.plans) {
    data.plans = pack.plans.map((plan, index) => ({
      id: plan.id,
      name: plan.name,
      price: plan.originalPrice || plan.price,
      price_prefix: plan.prefix || null,
      original_price: parseFloat(plan.originalPrice || plan.price),
      promo_price: plan.promoPrice ? parseFloat(plan.promoPrice) : null,
      discount_percentage: plan.discountPercentage ? parseFloat(plan.discountPercentage) : null,
      is_promo: plan.isPromo || false,
      target_fr: plan.target.fr,
      target_en: plan.target.en,
      features_fr: plan.features.fr,
      features_en: plan.features.en,
      order: index,
    }));
  }
  
  return data;
}

export const packsApi = {
  // Get all packs
  getAll: async (params?: { 
    service_category?: string; 
    web_type?: string;
    active?: boolean;
    search?: string;
  }): Promise<Pack[]> => {
    const response = await apiClient.get('/packs', { params });
    return response.data.data.map(transformPack);
  },

  // Get single pack
  getById: async (id: string): Promise<Pack> => {
    const response = await apiClient.get(`/packs/${id}`);
    return transformPack(response.data.data);
  },

  // Create pack
  create: async (data: Omit<Pack, 'id' | 'createdAt' | 'updatedAt'>): Promise<Pack> => {
    const backendData = transformToBackend(data);
    const response = await apiClient.post('/packs', backendData);
    return transformPack(response.data.data);
  },

  // Update pack
  update: async (id: string, data: Partial<Pack>): Promise<Pack> => {
    const backendData = transformToBackend(data);
    const response = await apiClient.put(`/packs/${id}`, backendData);
    return transformPack(response.data.data);
  },

  // Delete pack
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/packs/${id}`);
  },
};
