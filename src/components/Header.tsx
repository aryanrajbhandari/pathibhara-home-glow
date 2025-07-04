import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { name: 'Home', id: 'hero', type: 'scroll' },
    { name: 'About', id: 'about', type: 'scroll' },
    { name: 'Services', id: 'services', type: 'scroll' },
    { name: 'Projects', id: 'projects', type: 'scroll' },
    { name: 'Contact', id: 'contact', type: 'scroll' },
  ];

  const renderNavItem = (item: any) => {
    const baseClasses = "text-gray-700 hover:text-primary transition-colors duration-200";

    if (item.type === 'scroll') {
      if (isHomePage) {
        return (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id!)}
            className={baseClasses}
          >
            {item.name}
          </button>
        );
      } else {
        return (
          <Link
            key={item.id}
            to={`/#${item.id}`}
            className={baseClasses}
          >
            {item.name}
          </Link>
        );
      }
    }

    return (
      <Link
        key={item.path}
        to={item.path!}
        className={baseClasses}
      >
        {item.name}
      </Link>
    );
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        
        {/* LOGO + BRAND */}
        <div className="flex items-center gap-3">
          <img 
            src="/favicon.ico" 
            alt="Pathibhara Home Decoration Logo" 
            className="h-12 w-auto"
          />
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">Pathibhara</h1>
            <p className="text-xs text-gray-500">Home Decoration</p>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => renderNavItem(item))}
          <Link 
            to="/cost-estimator" 
            className="bg-primary text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors duration-200"
          >
            Get Estimate
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden">
          <button 
            aria-label="Open Menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-700 hover:text-primary transition-colors duration-200"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

      </div>

      {/* MOBILE NAVIGATION MENU */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => {
                const mobileClasses = "text-gray-700 hover:text-primary transition-colors duration-200 py-2 text-left";
                
                if (item.type === 'scroll') {
                  if (isHomePage) {
                    return (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id!)}
                        className={mobileClasses}
                      >
                        {item.name}
                      </button>
                    );
                  } else {
                    return (
                      <Link
                        key={item.id}
                        to={`/#${item.id}`}
                        className={mobileClasses}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    );
                  }
                }

                return null;
              })}
              <Link 
                to="/cost-estimator" 
                className="bg-primary text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors duration-200 text-center mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Estimate
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
