import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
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
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-20">
        {/* Left side - Logo and Brand */}
        <div className="flex items-center gap-3">
          <img 
            src="/favicon.ico" 
            alt="Pathibhara Home Glow Logo" 
            className="h-10 w-auto" 
          />
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-bold text-gray-900">Pathibhara</span>
            <span className="text-sm text-gray-500">Home Decoration</span>
          </div>
        </div>

        {/* Right side - Navigation */}
        <nav className="hidden md:flex space-x-8">
          {navItems.map((item) => renderNavItem(item))}
        </nav>

        {/* Mobile Hamburger Menu */}
        <button
          className="md:hidden text-gray-700 hover:text-primary transition-colors duration-200"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => {
                const mobileClasses = "text-gray-700 hover:text-primary transition-colors duration-200 py-2";
                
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

                return (
                  <Link
                    key={item.path}
                    to={item.path!}
                    className={mobileClasses}
                    onClick={() => setIsMenuOpen(false)}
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
};

export default Header;
