import { useRef, useSyncExternalStore } from 'react';
import { gsap, useGSAP } from './gsap';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

export const MOTION = {
  ease: {
    out: 'power3.out',
    expo: 'expo.out',
  },
  duration: {
    quick: 0.6,
    reveal: 0.9,
    page: 0.7,
    hero: 1.1,
  },
  reveal: {
    y: 24,
    start: 'top 92%',
    stagger: 0.06,
  },
  hero: {
    y: 12,
    stagger: 0.08,
    charStagger: 0.02,
  },
} as const;

const subscribeToMotionPreference = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false
  );
}

export function revealOnScroll(scope: HTMLElement): void {
  const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope);
  if (!targets.length) return;

  targets.forEach((target) => {
    gsap.from(target, {
      y: MOTION.reveal.y,
      autoAlpha: 0,
      duration: MOTION.duration.reveal,
      ease: MOTION.ease.out,
      scrollTrigger: {
        trigger: target,
        start: MOTION.reveal.start,
        once: true,
      },
    });
  });
}

export function introPage(element: HTMLElement | null): void {
  if (!element) return;

  gsap.from(element, {
    autoAlpha: 0,
    y: 16,
    duration: MOTION.duration.page,
    ease: MOTION.ease.out,
  });
}

interface PageMotionOptions<T extends HTMLElement> {
  intro?: boolean;
  reveal?: boolean;
  animate?: (scope: T) => void | (() => void);
}

export function usePageMotion<T extends HTMLElement>(
  options: PageMotionOptions<T> = {}
) {
  const { intro = true, reveal = true, animate } = options;
  const scope = useRef<T>(null);
  const latest = useRef({ intro, reveal, animate });
  latest.current = { intro, reveal, animate };

  useGSAP(
    () => {
      const element = scope.current;
      if (!element) return;

      const motion = gsap.matchMedia();

      motion.add(
        MOTION_OK,
        () => {
          const {
            intro: wantsIntro,
            reveal: wantsReveal,
            animate: run,
          } = latest.current;

          if (wantsIntro) introPage(element);
          if (wantsReveal) revealOnScroll(element);

          const cleanup = run?.(element);
          return () => {
            if (typeof cleanup === 'function') cleanup();
          };
        },
        element
      );

      return () => motion.revert();
    },
    { scope }
  );

  return scope;
}
