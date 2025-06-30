import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const renderNavItem = (item: any, isMobile = false) => {
    const mobileClasses = "text-left text-gray-700 hover:text-primary font-medium transition-colors duration-200 py-2";
    const desktopClasses = "text-gray-700 hover:text-primary font-medium transition-colors duration-200 relative group";

    if (item.type === 'scroll') {
      if (isHomePage) {
        return (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id!)}
            className={isMobile ? mobileClasses : desktopClasses}
          >
            {item.name}
            {!isMobile && <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>}
          </button>
        );
      } else {
        return (
          <Link
            key={item.id}
            to={`/#${item.id}`}
            className={isMobile ? mobileClasses : desktopClasses}
            onClick={() => isMobile && setIsMenuOpen(false)}
          >
            {item.name}
            {!isMobile && <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>}
          </Link>
        );
      }
    }

    return (
      <Link
        key={item.path}
        to={item.path!}
        className={isMobile ? mobileClasses : desktopClasses}
        onClick={() => isMobile && setIsMenuOpen(false)}
      >
        {item.name}
        {!isMobile && <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>}
      </Link>
    );
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Logo width={40} height={40} />
            <div>
              <h1 className="text-xl font-bold text-gray-900">Pathibhara</h1>
              <p className="text-xs text-gray-600">Home Decoration</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => renderNavItem(item))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => renderNavItem(item, true))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
