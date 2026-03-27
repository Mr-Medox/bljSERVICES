import { authApiClient } from './client';
import { Note } from '../types/admin';

// Transform backend snake_case to frontend camelCase
function transformNote(data: any): Note {
  return {
    id: data.id?.toString() || '',
    title: data.title || '',
    content: data.content || '',
    category: data.category || 'general',
    isPinned: data.is_pinned || false,
    createdAt: data.created_at || '',
    updatedAt: data.updated_at || '',
  };
}

export async function getNotes(): Promise<Note[]> {
  const response = await authApiClient.get('/notes');
  return response.data.map(transformNote);
}

export async function getNote(id: string): Promise<Note> {
  const response = await authApiClient.get(`/notes/${id}`);
  return transformNote(response.data);
}

export async function createNote(data: Partial<Note>): Promise<Note> {
  const backendData: any = {
    title: data.title,
    content: data.content,
    category: data.category || 'general',
    is_pinned: data.isPinned || false,
  };

  const response = await authApiClient.post('/notes', backendData);
  return transformNote(response.data.note);
}

export async function updateNote(id: string, data: Partial<Note>): Promise<Note> {
  const backendData: any = {};
  
  if (data.title !== undefined) backendData.title = data.title;
  if (data.content !== undefined) backendData.content = data.content;
  if (data.category !== undefined) backendData.category = data.category;
  if (data.isPinned !== undefined) backendData.is_pinned = data.isPinned;

  const response = await authApiClient.put(`/notes/${id}`, backendData);
  return transformNote(response.data.note);
}

export async function deleteNote(id: string): Promise<void> {
  await authApiClient.delete(`/notes/${id}`);
}

export async function toggleNotePin(id: string): Promise<Note> {
  const response = await authApiClient.post(`/notes/${id}/toggle-pin`);
  return transformNote(response.data.note);
}

export async function getPinnedNotes(): Promise<Note[]> {
  const response = await authApiClient.get('/dashboard/pinned-notes');
  return response.data.map(transformNote);
}
