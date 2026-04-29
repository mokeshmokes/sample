import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Monitor, Server, Shield, Smartphone, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { title: 'Home', path: '/' },
    { title: 'About Us', path: '#about' },
    { 
      title: 'Services', 
      path: '#services',
      dropdown: [
        'IT CONSULTING', 'ONE TIME INSTALLATION SERVICES', 'ANNUAL MAINTENANCE CONTRACT',
        'REGULAR MAINTENANCE SERVICES', 'ONCALL SUPPORT', 'REMOTE MANAGEMENT IT SERVICES',
        'INTERNET & INTRANET'
      ]
    },
    { 
      title: 'Products', 
      path: '#products',
      dropdown: [
        'DESKTOP', 'LAPTOP', 'SERVER', 'FIREWALL', 'NETWORK ATTACHED STORAGE – NAS',
        'PRINTER', 'ROUTER & SWITCHES', 'CCTV'
      ]
    },
    { 
      title: 'Website', 
      path: '#website',
      dropdown: [
        'WEB SERVICES', 'WEB DEVELOPMENT', 'MOBILE APP DEVELOPMENT', 'WEB HOSTING',
        'SEARCH ENGINE OPTIMIZATION [SEO]', 'DOMAIN REGISTRATION'
      ]
    },
    { 
      title: 'Technical', 
      path: '#technical',
      dropdown: ['BUSINESS UNITS', 'SOFTWARE DEVELOPMENT', 'PORTFOLIO']
    },
    { title: 'Visit Us', path: '#contact' }
  ];

  const handleNavClick = (path) => {
    if (path.startsWith('#')) {
      const element = document.querySelector(path);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-brand-dark/95 backdrop-blur-md py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className={`text-2xl font-bold tracking-tighter ${scrolled ? 'text-brand-dark' : 'text-white'}`}>
              <span className="text-brand-light">UNIVERSAL</span> TECHNOLOGY
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-1 lg:space-x-4 items-center">
            {menuItems.map((item, index) => (
              <div 
                key={index} 
                className="relative"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => handleNavClick(item.path)}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200
                    ${scrolled ? 'text-slate-700 hover:text-brand-primary hover:bg-slate-100' : 'text-slate-200 hover:text-white hover:bg-white/10'}`}
                >
                  {item.title}
                  {item.dropdown && <ChevronDown className="ml-1 h-4 w-4" />}
                </button>
                
                {/* Dropdown */}
                {item.dropdown && activeDropdown === index && (
                  <div className="absolute top-full left-0 w-64 pt-2">
                    <div className="bg-white rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 overflow-hidden">
                      {item.dropdown.map((dropItem, dropIndex) => (
                        <a
                          key={dropIndex}
                          href={`#${item.title.toLowerCase()}`}
                          className="block px-4 py-3 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-primary hover:bg-blue-50 transition-colors border-b border-slate-50 last:border-0"
                        >
                          {dropItem}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <a 
              href="#contact" 
              className="ml-4 px-6 py-2 rounded-full bg-brand-primary text-white font-medium hover:bg-brand-light transition-colors duration-300 shadow-md"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled ? 'text-brand-dark hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {menuItems.map((item, index) => (
                <div key={index}>
                  <button
                    onClick={() => handleNavClick(item.path)}
                    className="w-full flex justify-between items-center px-3 py-3 rounded-md text-base font-medium text-slate-800 hover:text-brand-primary hover:bg-slate-50"
                  >
                    {item.title}
                  </button>
                  {item.dropdown && (
                    <div className="pl-6 space-y-1 pb-2 border-b border-slate-100">
                      {item.dropdown.map((dropItem, dropIndex) => (
                        <a
                          key={dropIndex}
                          href={`#${item.title.toLowerCase()}`}
                          className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-primary"
                        >
                          {dropItem}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
