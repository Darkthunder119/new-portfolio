import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop(): null {
  const { pathname } = useLocation();

  useEffect(() => {
    // Prevent the browser from restoring scroll on history navigation/refresh
    if ('scrollRestoration' in window.history) {
      const prev = window.history.scrollRestoration;
      try {
        window.history.scrollRestoration = 'manual';
      } catch (e) {
        // some browsers may throw in some contexts; ignore
      }
      return () => {
        try {
          window.history.scrollRestoration = prev;
        } catch (e) {
          // ignore
        }
      };
    }
    return () => null;
  }, []);

  useEffect(() => {
    // Always scroll to top on pathname change (including initial load).
    // 'instant' overrides the CSS smooth behaviour: a smooth scroll started
    // against the old page gets clamped when the new page's height differs,
    // which left visitors stranded mid-page.
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}
