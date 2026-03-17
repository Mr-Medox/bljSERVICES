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
  title: string;
  category: {
    fr: string;
    en: string;
  };
  type: 'website' | 'e-commerce' | 'app' | 'other';
  image: string;
  description: {
    fr: string;
    en: string;
  };
  url?: string;
  tags?: string[];
  featured: boolean;
  published?: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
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
  serviceType: string;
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
  name: string;
  price: string;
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
  location: 'top' | 'pricing';
  content: {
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
  styling: {
    backgroundColor: string;
    textColor: string;
    highlightColor: string;
  };
  behavior: {
    dismissible: boolean;
    animation: 'slide' | 'fade' | 'none';
  };
  schedule: {
    startDate: string;
    endDate: string;
  };
  active: boolean;
  createdAt: string;
  updatedAt: string;
}
