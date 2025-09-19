import React from 'react';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  return (
    <header className={`bg-dark text-white py-4 sticky top-0 z-50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">
            LEVERAGEAI
          </div>
          <nav className="flex gap-8 items-center">
            <a
              href="#home"
              className="text-white hover:text-primary transition-colors duration-300"
            >
              Home
            </a>
            <a
              href="#portfolio"
              className="text-white hover:text-primary transition-colors duration-300"
            >
              Portfolio
            </a>
            <a
              href="#services"
              className="text-white hover:text-primary transition-colors duration-300"
            >
              Services
            </a>
            <a
              href="#about"
              className="text-white hover:text-primary transition-colors duration-300"
            >
              About
            </a>
            <a
              href="#contact"
              className="bg-primary text-dark px-6 py-3 rounded-md font-bold text-sm transition-transform duration-200 hover:-translate-y-0.5"
            >
              Get Started
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;