import { apiClient } from './client';

export interface MessageTemplateData {
  id: string;
  name: {
    fr: string;
    en: string;
  };
  category: 'general' | 'reservation' | 'followup' | 'cancellation' | 'reminder';
  content: {
    fr: string;
    en: string;
  };
  variables: string[];
  isDefault: boolean;
  active: boolean;
  usageCount: number;
  lastUsed?: string;
  createdAt: string;
  updatedAt: string;
}

interface BackendMessageTemplate {
  id: string;
  name: {
    fr: string;
    en: string;
  };
  category: string;
  content: {
    fr: string;
    en: string;
  };
  variables: string[];
  is_default: boolean;
  active: boolean;
  usage_count: number;
  last_used: string | null;
  created_at: string;
  updated_at: string;
}

// Transform backend data to frontend format
function transformTemplate(template: BackendMessageTemplate): MessageTemplateData {
  return {
    id: template.id,
    name: template.name,
    category: template.category as MessageTemplateData['category'],
    content: template.content,
    variables: template.variables,
    isDefault: template.is_default,
    active: template.active,
    usageCount: template.usage_count,
    lastUsed: template.last_used || undefined,
    createdAt: template.created_at,
    updatedAt: template.updated_at,
  };
}

// Transform frontend data to backend format
function transformToBackend(template: Partial<MessageTemplateData>): any {
  const data: any = {};
  
  if (template.name) data.name = template.name;
  if (template.category) data.category = template.category;
  if (template.content) data.content = template.content;
  if (template.variables !== undefined) data.variables = template.variables;
  if (template.isDefault !== undefined) data.is_default = template.isDefault;
  if (template.active !== undefined) data.active = template.active;
  
  return data;
}

export const messageTemplatesApi = {
  // Get all templates
  getAll: async (params?: { category?: string; active?: boolean; search?: string }): Promise<MessageTemplateData[]> => {
    const response = await apiClient.get('/message-templates', { params });
    return response.data.data.map(transformTemplate);
  },

  // Get single template
  getById: async (id: string): Promise<MessageTemplateData> => {
    const response = await apiClient.get(`/message-templates/${id}`);
    return transformTemplate(response.data.data);
  },

  // Create template
  create: async (data: Omit<MessageTemplateData, 'id' | 'createdAt' | 'updatedAt' | 'usageCount' | 'lastUsed'>): Promise<MessageTemplateData> => {
    const backendData = transformToBackend(data);
    const response = await apiClient.post('/message-templates', backendData);
    return transformTemplate(response.data.data);
  },

  // Update template
  update: async (id: string, data: Partial<MessageTemplateData>): Promise<MessageTemplateData> => {
    const backendData = transformToBackend(data);
    const response = await apiClient.put(`/message-templates/${id}`, backendData);
    return transformTemplate(response.data.data);
  },

  // Delete template
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/message-templates/${id}`);
  },

  // Increment usage
  incrementUsage: async (id: string): Promise<MessageTemplateData> => {
    const response = await apiClient.post(`/message-templates/${id}/increment-usage`);
    return transformTemplate(response.data.data);
  },
};
