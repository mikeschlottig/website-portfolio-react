import React from 'react';
import type { PortfolioCardProps } from '../types';

const PortfolioCard: React.FC<PortfolioCardProps> = ({ project, className = '' }) => {
  const handleCardClick = () => {
    if (project.url && project.url !== '#') {
      window.open(project.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className={`bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border-2 border-transparent hover:border-primary cursor-pointer relative ${className}`}
      onClick={handleCardClick}
    >
      {project.badge && (
        <div
          className={`absolute top-4 right-4 px-3 py-1 rounded-xl text-xs font-bold z-10 ${
            project.badge === 'new'
              ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white'
              : 'bg-gradient-to-r from-primary to-primaryDark text-dark'
          }`}
        >
          {project.badge === 'new' ? 'New' : 'Featured'}
        </div>
      )}

      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
          {project.title}
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium transition-colors duration-300 hover:bg-green-100 hover:text-primaryDark"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center">
          {project.url && project.url !== '#' ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-primary font-semibold transition-colors duration-300 hover:text-primaryDark flex-1"
              onClick={(e) => e.stopPropagation()}
            >
              View Live Site
              <span className="ml-2 transition-transform duration-300 hover:translate-x-1">
                →
              </span>
            </a>
          ) : (
            <span className="text-gray-400 flex-1">
              Coming Soon
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioCard;