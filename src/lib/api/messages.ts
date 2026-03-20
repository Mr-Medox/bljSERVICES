import { apiClient, authApiClient } from './client';
import { Message } from '../types/admin';

export interface CreateMessageData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  message: string;
  priority?: 'normal' | 'urgent';
}

// Transform backend snake_case to frontend camelCase
function transformMessage(data: any): Message {
  return {
    id: data.id?.toString() || '',
    firstName: data.first_name || '',
    lastName: data.last_name || '',
    email: data.email || '',
    phone: data.phone || '',
    message: data.message || '',
    status: data.status || 'new',
    priority: data.priority || 'normal',
    createdAt: data.created_at || '',
    readAt: data.read_at || undefined,
    repliedAt: data.replied_at || undefined,
  };
}

// Public endpoint - no auth required
export async function createMessage(data: CreateMessageData): Promise<Message> {
  const response = await apiClient.post('/messages', data);
  return transformMessage(response.data.data);
}

// Admin endpoints - auth required
export async function getMessages(filters?: { status?: string; search?: string }): Promise<Message[]> {
  const params = new URLSearchParams();
  if (filters?.status) params.append('status', filters.status);
  if (filters?.search) params.append('search', filters.search);
  
  const response = await authApiClient.get(`/messages?${params.toString()}`);
  return response.data.map(transformMessage);
}

export async function getMessage(id: string): Promise<Message> {
  const response = await authApiClient.get(`/messages/${id}`);
  return transformMessage(response.data);
}

export async function updateMessage(id: string, data: Partial<Message>): Promise<Message> {
  // Transform camelCase to snake_case for backend
  const backendData: any = {};
  
  if (data.status !== undefined) backendData.status = data.status;
  if (data.priority !== undefined) backendData.priority = data.priority;
  if (data.adminNotes !== undefined) backendData.admin_notes = data.adminNotes;
  
  const response = await authApiClient.put(`/messages/${id}`, backendData);
  return transformMessage(response.data.data);
}

export async function deleteMessage(id: string): Promise<void> {
  await authApiClient.delete(`/messages/${id}`);
}
