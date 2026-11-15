import { useCallback, useEffect, useState } from 'react';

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
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (isAtTop) {
      const el = document.getElementById('skills');
      if (!el) return;
      el.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }
  }, [isAtTop]);

  return (
    <button
      onClick={handleClick}
      aria-label={isAtTop ? 'Scroll to skills' : 'Scroll to top'}
      className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-strong transition-colors hover:text-ink"
    >
      {isAtTop ? 'Scroll to skills' : 'Back to top'}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
        className={`h-3.5 w-3.5 transition-transform duration-300 ${
          isAtTop ? 'motion-safe:animate-bounce' : 'rotate-180'
        }`}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </button>
  );
}
