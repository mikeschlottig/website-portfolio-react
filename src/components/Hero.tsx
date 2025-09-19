import React from 'react';
import type { PortfolioStats } from '../types';

interface HeroProps {
  stats: PortfolioStats;
  className?: string;
}

const Hero: React.FC<HeroProps> = ({ stats, className = '' }) => {
  return (
    <section className={`bg-gradient-to-br from-gradient-start to-gradient-end text-white py-16 text-center ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Our Portfolio
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-95">
          High-performance websites and applications that deliver real business results
        </p>
        <div className="flex flex-wrap justify-center gap-12 mt-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary">
              {stats.projectsCompleted}
            </div>
            <div className="text-sm opacity-90">
              Projects Completed
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary">
              {stats.averageBuildTime}
            </div>
            <div className="text-sm opacity-90">
              Hours Average Build
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary">
              {stats.performanceScore}
            </div>
            <div className="text-sm opacity-90">
              Performance Score
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;