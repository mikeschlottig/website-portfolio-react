import { useState, useMemo } from 'react';
import type { Project, UsePortfolioFilterReturn } from '../types';
import { categories } from '../data/projects';

export const usePortfolioFilter = (projects: Project[]): UsePortfolioFilterReturn => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return projects;
    }
    return projects.filter(project => project.category.includes(activeCategory));
  }, [projects, activeCategory]);

  return {
    filteredProjects,
    activeCategory,
    setActiveCategory,
    categories
  };
};