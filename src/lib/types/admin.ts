// Admin Panel Types

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'editor';
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: {
    fr: string;
    en: string;
  };
  category_fr?: string; // Backend format
  category_en?: string; // Backend format
  type: 'website' | 'e-commerce' | 'app' | 'other';
  deployment_type?: 'offline' | 'online';
  image: string;
  image_path?: string; // Backend format
  image_url?: string; // Backend format
  description: {
    fr: string;
    en: string;
  };
  description_fr?: string; // Backend format
  description_en?: string; // Backend format
  url?: string;
  tags?: string[];
  featured: boolean;
  published?: boolean;
  order: number;
  zip_file_path?: string;
  extracted_path?: string;
  file_size?: number;
  view_count?: number;
  portfolio_url?: string;
  createdAt: string;
  updatedAt: string;
  created_at?: string; // Backend format
  updated_at?: string; // Backend format
}

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  unreadMessages: number;
  upcomingEvents: number;
  monthlyRevenue: number;
  totalReservations: number;
  pendingReservations: number;
  websiteVisitors: number;
  reservationsTrend: number;
  visitorsTrend: number;
  reservationsTrendData: number[];
  visitorsTrendData: number[];
  conversionRate: number;
  avgResponseTime: string;
  avgResponseTimeHours: number;
  objectivesProgress: {
    percentage: number;
    completed: number;
    total: number;
    message: string;
  };
}

export interface Message {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  priority: 'normal' | 'urgent';
  createdAt: string;
  readAt?: string;
  repliedAt?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  type: 'meeting' | 'deadline' | 'reminder';
  clientName?: string;
  clientEmail?: string;
  clientPhone?: string;
  serviceType?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  priority: 'normal' | 'urgent';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Reservation {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  company?: string;
  city?: string;
  serviceType: string;
  servicesRequested?: string[];
  meetingType?: 'google_meet' | 'physical';
  preferredDate: string;
  preferredTime: string;
  message: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'archived';
  submittedAt: string;
  adminNotes?: string;
}

export interface MessageTemplate {
  id: string;
  name: string;
  content: string;
  variables: string[];
}

export interface WhatsAppTemplate {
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

// Enhanced Pack & Offer Types
export interface Pack {
  id: string;
  serviceCategory: 'web' | 'marketing' | 'social' | 'design' | 'content';
  webType?: 'vitrine' | 'ecommerce' | 'landing' | 'webapp' | 'refonte';
  title: {
    fr: string;
    en: string;
  };
  plans: PackPlan[];
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PackPlan {
  id?: number;
  name: string;
  price: string;
  originalPrice: string;
  promoPrice?: string;
  discountPercentage?: string;
  isPromo: boolean;
  prefix?: string;
  target: {
    fr: string;
    en: string;
  };
  features: {
    fr: string[];
    en: string[];
  };
  promoFeatures?: {
    fr: string[];
    en: string[];
  };
}

export interface Offer {
  id: string;
  title: {
    fr: string;
    en: string;
  };
  description: {
    fr: string;
    en: string;
  };
  discountType: 'percentage' | 'fixed' | 'override';
  discountValue: number;
  discountPercent?: number; // Legacy support
  scope: 'global' | 'service' | 'pack' | 'plan';
  targetIds: string[];
  appliesTo?: string[]; // Legacy support
  startDate?: string;
  endDate?: string;
  validUntil: string;
  timezone?: string;
  showTopBanner: boolean;
  showPricingBanner: boolean;
  badgeText?: {
    fr: string;
    en: string;
  };
  badgeColor?: string;
  active: boolean;
  priority?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Banner {
  id: string;
  location: 'top' | 'pricing'; // Backward compatibility
  banner_type: 'top' | 'section';
  position: number;
  offer_id?: number | null;
  offer?: Offer;
  
  // Badge fields (for section banners)
  badge_primary_fr?: string;
  badge_primary_en?: string;
  badge_secondary_fr?: string;
  badge_secondary_en?: string;
  
  // Heading fields (for section banners)
  heading_text_fr?: string;
  heading_text_en?: string;
  heading_highlight_fr?: string;
  heading_highlight_en?: string;
  
  // Description fields (for section banners)
  description_fr?: string;
  description_en?: string;
  
  // Message fields (for top banners)
  message_fr: string;
  message_en: string;
  highlight_fr?: string;
  highlight_en?: string;
  cta_fr?: string;
  cta_en?: string;
  
  // Link fields (for top banners)
  link_url?: string;
  link_text_fr?: string;
  link_text_en?: string;
  
  // Styling
  background_color: string;
  text_color: string;
  highlight_color: string;
  
  // Behavior
  dismissible: boolean;
  animation: 'slide' | 'fade' | 'none';
  
  // Schedule
  start_date?: string;
  end_date?: string;
  expiration_date?: string;
  show_countdown: boolean;
  countdown_display_type: 'timer' | 'date';
  
  // Icon (for section banners)
  icon_type: 'trophy' | 'none' | 'custom';
  custom_icon_url?: string;
  
  active: boolean;
  created_at: string;
  updated_at: string;
  
  // Legacy format support
  content?: {
    fr: {
      message: string;
      highlight: string;
      cta: string;
    };
    en: {
      message: string;
      highlight: string;
      cta: string;
    };
  };
  styling?: {
    backgroundColor: string;
    textColor: string;
    highlightColor: string;
  };
  behavior?: {
    dismissible: boolean;
    animation: 'slide' | 'fade' | 'none';
  };
  schedule?: {
    startDate: string;
    endDate: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface Objective {
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  targetDate?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  isOverdue?: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: 'general' | 'client' | 'project' | 'reminder' | 'idea';
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardWidget {
  id: string;
  name: string;
  description: string;
  icon: string;
  isVisible: boolean;
  order: number;
  settings?: Record<string, any>;
}

export interface DashboardSettings {
  widgets: DashboardWidget[];
}

export interface UpdateDashboardSettingsRequest {
  widgets: Array<{
    widget_id: string;
    is_visible: boolean;
    order_position: number;
    settings?: Record<string, any>;
  }>;
}
