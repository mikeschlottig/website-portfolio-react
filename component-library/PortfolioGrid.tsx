import React, { useEffect, useState } from 'react';
import PortfolioCard from './PortfolioCard';
import type { PortfolioGridProps } from '../types';

const PortfolioGrid: React.FC<PortfolioGridProps> = ({ projects, activeCategory }) => {
  const [visibleProjects, setVisibleProjects] = useState(projects);

  useEffect(() => {
    // Filter projects based on active category
    const filtered = activeCategory === 'all'
      ? projects
      : projects.filter(project => project.category.includes(activeCategory));

    setVisibleProjects(filtered);
  }, [projects, activeCategory]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {visibleProjects.map((project, index) => (
        <PortfolioCard
          key={project.id}
          project={project}
          className={`opacity-0 translate-y-5 animate-fadeInUp`}
        />
      ))}
    </div>
  );
};

export default PortfolioGrid;