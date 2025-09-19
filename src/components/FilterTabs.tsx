import React from 'react';
import type { FilterTabsProps } from '../types';

const FilterTabs: React.FC<FilterTabsProps> = ({
  categories,
  activeCategory,
  onCategoryChange
}) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-12">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
            activeCategory === category.id
              ? 'bg-primary text-dark'
              : 'bg-gray-100 text-gray-600 hover:bg-primary hover:text-dark'
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;