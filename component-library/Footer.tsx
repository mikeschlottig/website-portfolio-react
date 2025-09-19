import React from 'react';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  return (
    <footer className={`bg-dark text-white py-8 text-center ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        <p>
          &copy; 2025 LEVERAGEAI LLC. High-performance websites delivered fast.
        </p>
      </div>
    </footer>
  );
};

export default Footer;