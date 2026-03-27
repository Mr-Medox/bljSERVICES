import { authApiClient } from './client';
import { Objective } from '../types/admin';

// Transform backend snake_case to frontend camelCase
function transformObjective(data: any): Objective {
  return {
    id: data.id?.toString() || '',
    title: data.title || '',
    description: data.description || undefined,
    status: data.status || 'pending',
    priority: data.priority || 'medium',
    targetDate: data.target_date || undefined,
    completedAt: data.completed_at || undefined,
    createdAt: data.created_at || '',
    updatedAt: data.updated_at || '',
    isOverdue: data.is_overdue || false,
  };
}

export async function getObjectives(): Promise<Objective[]> {
  const response = await authApiClient.get('/objectives');
  return response.data.map(transformObjective);
}

export async function getObjective(id: string): Promise<Objective> {
  const response = await authApiClient.get(`/objectives/${id}`);
  return transformObjective(response.data);
}

export async function createObjective(data: Partial<Objective>): Promise<Objective> {
  const backendData: any = {
    title: data.title,
    description: data.description,
    status: data.status || 'pending',
    priority: data.priority || 'medium',
    target_date: data.targetDate,
  };

  const response = await authApiClient.post('/objectives', backendData);
  return transformObjective(response.data.objective);
}

export async function updateObjective(id: string, data: Partial<Objective>): Promise<Objective> {
  const backendData: any = {};
  
  if (data.title !== undefined) backendData.title = data.title;
  if (data.description !== undefined) backendData.description = data.description;
  if (data.status !== undefined) backendData.status = data.status;
  if (data.priority !== undefined) backendData.priority = data.priority;
  if (data.targetDate !== undefined) backendData.target_date = data.targetDate;

  const response = await authApiClient.put(`/objectives/${id}`, backendData);
  return transformObjective(response.data.objective);
}

export async function deleteObjective(id: string): Promise<void> {
  await authApiClient.delete(`/objectives/${id}`);
}

export async function toggleObjectiveComplete(id: string): Promise<Objective> {
  const response = await authApiClient.post(`/objectives/${id}/toggle-complete`);
  return transformObjective(response.data.objective);
}
