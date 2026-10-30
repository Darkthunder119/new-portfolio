import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const scrollToTopIfOnHome = () => {
    try {
      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (location.pathname === '/') {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
      }
    } catch (e) {
      // ignore in non-browser environments
    }
  };

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `px-2 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
      isActive
        ? 'bg-teal-500 text-white'
        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
    }`;

  const mobileNavLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300 ${
      isActive
        ? 'bg-teal-500 text-white'
        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
    }`;

  return (
    <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link
              to="/"
              onClick={scrollToTopIfOnHome}
              className="text-xl font-bold text-white"
            >
              Gurtaj Chhabra
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="flex items-baseline gap 4">
              <NavLink
                to="/"
                className={navLinkClasses}
                onClick={scrollToTopIfOnHome}
              >
                Home
              </NavLink>
              <NavLink to="/projects" className={navLinkClasses}>
                Projects
              </NavLink>
              <NavLink to="/contact" className={navLinkClasses}>
                Contact
              </NavLink>
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink
              to="/"
              className={mobileNavLinkClasses}
              onClick={() => {
                setIsMenuOpen(false);
                scrollToTopIfOnHome();
              }}
            >
              Home
            </NavLink>
            <NavLink
              to="/projects"
              className={mobileNavLinkClasses}
              onClick={() => setIsMenuOpen(false)}
            >
              Projects
            </NavLink>
            <NavLink
              to="/contact"
              className={mobileNavLinkClasses}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
