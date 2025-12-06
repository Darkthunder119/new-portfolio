import React, { useCallback, useEffect, useState } from 'react';

export default function ToggleScrollButton() {
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const skillsEl = document.getElementById('skills');
    if (!skillsEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // If the skills section is intersecting the viewport, we're not at the top
        setIsAtTop(!entry.isIntersecting);
      },
      { root: null, threshold: 0.2 }
    );

    observer.observe(skillsEl);
    return () => observer.disconnect();
  }, []);

  const handleClick = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isAtTop) {
      const el = document.getElementById('skills');
      if (!el) return;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    } else {
      // scroll to top
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, [isAtTop]);

  const chevronClasses = `w-6 h-6 transition-transform duration-300 ${isAtTop ? 'motion-safe:animate-bounce' : ''} ${isAtTop ? '' : 'rotate-180'}`;

  return (
    <button
      onClick={handleClick}
      aria-label={isAtTop ? 'Scroll to skills' : 'Scroll to top'}
      title={isAtTop ? 'Scroll to skills' : 'Scroll to top'}
      className="inline-flex items-center justify-center p-1 text-teal-400 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-600"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        className={chevronClasses}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}
