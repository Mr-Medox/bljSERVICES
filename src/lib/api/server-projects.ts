/**
 * Server-side API utilities for fetching projects
 * These functions run on the Next.js server and can be used in Server Components
 */

import { transformProjectFromBackend } from '../utils/projectTransform';
import { Project } from '../types/admin';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

interface FetchProjectsOptions {
  published?: boolean;
  featured?: boolean;
  limit?: number;
}

/**
 * Fetch published projects for public portfolio
 * This runs on the server side and supports ISR/SSR
 */
export async function getPublishedProjects(options: FetchProjectsOptions = {}): Promise<Project[]> {
  try {
    const params = new URLSearchParams();
    
    // Only show published projects by default
    if (options.published !== false) {
      params.append('published', '1');
    }
    
    if (options.featured) {
      params.append('featured', '1');
    }
    
    if (options.limit) {
      params.append('limit', String(options.limit));
    }

    // Fetch up to 100 projects to avoid the default 15-item pagination cutoff
    if (!options.limit) {
      params.append('per_page', '100');
    }

    const url = `${API_URL}/projects?${params.toString()}`;
    
    const response = await fetch(url, {
      cache: 'no-store', // Disable caching for now, can be changed to revalidate
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      console.error(`Failed to fetch projects: ${response.status} ${response.statusText}`);
      return [];
    }

    const data = await response.json();
    
    // Handle paginated response
    const projects = data.data || data;
    
    if (!Array.isArray(projects)) {
      console.error('Invalid response format: expected array of projects');
      return [];
    }

    // Transform backend format to frontend format
    const transformedProjects = projects.map(transformProjectFromBackend);
    
    // Sort by order field
    return transformedProjects.sort((a, b) => a.order - b.order);
  } catch (error) {
    console.error('Error fetching published projects:', error);
    return [];
  }
}

/**
 * Fetch a single project by slug for public portfolio
 */
export async function getPublishedProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const url = `${API_URL}/projects/${slug}`;
    
    const response = await fetch(url, {
      cache: 'no-store',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      console.error(`Failed to fetch project: ${response.status} ${response.statusText}`);
      return null;
    }

    const data = await response.json();
    
    // Check if project is published
    if (!data.published) {
      return null;
    }

    return transformProjectFromBackend(data);
  } catch (error) {
    console.error('Error fetching project by slug:', error);
    return null;
  }
}
