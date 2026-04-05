import { Project } from '../types/admin';

/**
 * Transform backend project format to frontend format
 */
export function transformProjectFromBackend(backendProject: any): Project {
  return {
    id: String(backendProject.id),
    slug: backendProject.slug,
    title: backendProject.title,
    category: {
      fr: backendProject.category_fr,
      en: backendProject.category_en,
    },
    type: backendProject.type,
    deployment_type: backendProject.deployment_type || 'offline',
    image: backendProject.image_url || backendProject.image_path || '',
    description: {
      fr: backendProject.description_fr || '',
      en: backendProject.description_en || '',
    },
    url: backendProject.url,
    featured: backendProject.featured,
    published: backendProject.published,
    order: backendProject.order,
    zip_file_path: backendProject.zip_file_path,
    extracted_path: backendProject.extracted_path,
    file_size: backendProject.file_size,
    view_count: backendProject.view_count,
    portfolio_url: backendProject.portfolio_url,
    createdAt: backendProject.created_at,
    updatedAt: backendProject.updated_at,
  };
}

/**
 * Transform frontend project format to backend format
 */
export function transformProjectToBackend(frontendProject: Partial<Project>): any {
  return {
    title: frontendProject.title,
    category_fr: frontendProject.category?.fr,
    category_en: frontendProject.category?.en,
    type: frontendProject.type,
    deployment_type: frontendProject.deployment_type || 'offline',
    description_fr: frontendProject.description?.fr || '',
    description_en: frontendProject.description?.en || '',
    url: frontendProject.url,
    featured: frontendProject.featured,
    published: frontendProject.published,
    order: frontendProject.order,
  };
}
