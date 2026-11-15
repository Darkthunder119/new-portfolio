import { gsap } from './gsap';

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/**
 * Reveals every [data-reveal] descendant once as it enters the viewport.
 * Must be called from inside a gsap.matchMedia() motion-safe branch so
 * reduced-motion users never get a hidden-then-shown flash.
 */
export function revealOnScroll(scope: HTMLElement): void {
  const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope);

  targets.forEach((target) => {
    gsap.from(target, {
      y: 24,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: target,
        start: 'top 92%',
        once: true,
      },
    });
  });
}

/** Fades a freshly mounted page in. */
export function introPage(element: HTMLElement | null): void {
  if (!element) return;

  gsap.from(element, {
    autoAlpha: 0,
    y: 16,
    duration: 0.7,
    ease: 'power3.out',
  });
}
