import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Any navigation closes the menu, so it can't survive a route change.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Runs on every nav click, including a tap on the route already open —
  // otherwise the pathname never changes, the menu stays mounted, and the
  // page keeps whichever scroll offset it had.
  const handleNavClick = () => {
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const desktopLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-1.5 text-sm transition-colors duration-300 ${
      isActive ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink'
    }`;

  const mobileLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `block rounded-full px-4 py-2 text-base transition-colors duration-300 ${
      isActive ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink'
    }`;

  return (
    <header className="sticky top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-hairline bg-paper/80 px-4 py-2 backdrop-blur-md">
        <Link
          to="/"
          onClick={handleNavClick}
          className="text-sm font-medium tracking-tight"
        >
          Gurtaj Chhabra
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={desktopLinkClasses}
              onClick={handleNavClick}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center md:flex">
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1.5 text-xs text-ink-soft">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Open to work
          </span>
        </div>

        <button
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
          className="inline-flex items-center justify-center rounded-full p-2 text-ink-soft transition-colors hover:text-ink md:hidden"
          aria-controls="mobile-menu"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="mx-auto mt-2 max-w-6xl rounded-3xl border border-hairline bg-paper/95 p-2 backdrop-blur-md md:hidden"
        >
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={mobileLinkClasses}
              onClick={handleNavClick}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
