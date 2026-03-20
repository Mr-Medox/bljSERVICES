import { apiClient, authApiClient } from './client';
import { Reservation } from '../types/admin';

export interface CreateReservationData {
  client_name: string;
  email: string;
  phone: string;
  city?: string;
  company?: string;
  services_requested: string[];
  meeting_type: 'google_meet' | 'physical';
  message?: string;
}

// Transform backend snake_case to frontend camelCase
function transformReservation(data: any): Reservation {
  return {
    id: data.id?.toString() || '',
    clientName: data.client_name || '',
    email: data.email || '',
    phone: data.phone || '',
    company: data.company || undefined,
    serviceType: data.service_type || '',
    preferredDate: data.preferred_date || '',
    preferredTime: data.preferred_time || '',
    message: data.message || '',
    status: data.status || 'pending',
    submittedAt: data.submitted_at || data.created_at || '',
    adminNotes: data.admin_notes || undefined,
  };
}

// Public endpoint - no auth required
export async function createReservation(data: CreateReservationData): Promise<Reservation> {
  const response = await apiClient.post('/reservations', data);
  return transformReservation(response.data.reservation);
}

// Admin endpoints - auth required
export async function getReservations(): Promise<Reservation[]> {
  const response = await authApiClient.get('/reservations');
  return response.data.map(transformReservation);
}

export async function getReservation(id: string): Promise<Reservation> {
  const response = await authApiClient.get(`/reservations/${id}`);
  return transformReservation(response.data);
}

export async function updateReservation(id: string, data: Partial<Reservation>): Promise<Reservation> {
  const response = await authApiClient.put(`/reservations/${id}`, data);
  return transformReservation(response.data.reservation);
}

export async function deleteReservation(id: string): Promise<void> {
  await authApiClient.delete(`/reservations/${id}`);
}
