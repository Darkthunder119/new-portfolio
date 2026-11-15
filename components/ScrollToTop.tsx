import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop(): null {
  const { pathname } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      const prev = window.history.scrollRestoration;
      try {
        window.history.scrollRestoration = 'manual';
      } catch {
        return () => null;
      }
      return () => {
        try {
          window.history.scrollRestoration = prev;
        } catch {
          return;
        }
      };
    }
    return () => null;
  }, []);

  useEffect(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}
