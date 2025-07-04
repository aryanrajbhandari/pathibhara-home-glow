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
    { name: 'Cost Estimator', path: '/cost-estimator', type: 'link' },
  ];

  const renderNavItem = (item: any) => {
    const baseClasses = "text-gray-700 hover:text-primary transition-colors duration-300 relative group";

    if (item.type === 'scroll') {
      if (isHomePage) {
        return (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id!)}
            className={baseClasses}
          >
            {item.name}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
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
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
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
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
      </Link>
    );
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-14 md:h-16">
        
        {/* LOGO + BRAND */}
        <div className="flex items-center gap-3">
          <img 
            src="/favicon.ico"
            alt="Pathibhara Logo"
            className="h-8 md:h-10 w-auto object-contain hover:scale-105 transition-transform duration-300 ease-out"
          />
          <div className="flex flex-col leading-tight">
            <h1 className="text-base md:text-lg font-bold text-gray-900">Pathibhara</h1>
            <span className="text-[10px] md:text-xs text-gray-500">Home Decoration</span>
          </div>
        </div>

        {/* DESKTOP NAV LINKS */}
        <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
          {navItems.map((item) => renderNavItem(item))}
        </nav>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden">
          <button 
            aria-label="Open Menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-700 hover:text-primary transition-colors duration-300 p-2 rounded-md hover:bg-gray-50"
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
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg animate-fade-in-down">
          <nav className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item, index) => {
                const mobileClasses = "text-gray-700 hover:text-primary transition-colors duration-300 py-2 text-left hover:bg-gray-50 rounded-md px-2";
                
                if (item.type === 'scroll') {
                  if (isHomePage) {
                    return (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id!)}
                        className={mobileClasses}
                        style={{ animationDelay: `${index * 100}ms` }}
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
                        style={{ animationDelay: `${index * 100}ms` }}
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
                    className={mobileClasses}
                    onClick={() => setIsMenuOpen(false)}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
