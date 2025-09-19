// Core Data Types
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: string[];
  url: string;
  image: string;
  badge?: 'new' | 'featured';
}

export interface Category {
  id: string;
  label: string;
}

// Component Props Types
export interface PortfolioCardProps {
  project: Project;
  className?: string;
}

export interface FilterTabsProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export interface PortfolioGridProps {
  projects: Project[];
  activeCategory: string;
}

// Contact Form Types
export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
  projectType: 'business-website' | 'e-commerce' | 'web-application' | 'ai-integration' | 'mobile-app' | 'consulting' | 'other';
}

export interface ContactFormProps {
  className?: string;
  onSubmit?: (data: ContactFormData) => void;
}

export interface ContactFormResponse {
  success: boolean;
  message: string;
  id?: string;
  timestamp?: string;
  error?: string;
}

// API Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Hook Types
export interface UsePortfolioFilterReturn {
  filteredProjects: Project[];
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  categories: Category[];
}

// Stats Types
export interface PortfolioStats {
  projectsCompleted: string;
  averageBuildTime: string;
  performanceScore: string;
}