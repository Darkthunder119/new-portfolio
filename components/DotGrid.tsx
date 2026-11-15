import { useEffect, useRef } from 'react';

const SPACING = 26;
const BASE_RADIUS = 1.1;
const PEAK_RADIUS = 2.6;
const INFLUENCE = 160;
const BASE_ALPHA = 0.14;
const PEAK_ALPHA = 0.6;

/**
 * Fixed, non-interactive canvas of dots. Each dot grows and darkens with the
 * cursor's proximity, eased in a rAF loop so the field trails rather than snaps.
 * Renders a single static frame when the user prefers reduced motion.
 */
export default function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduce = reduceQuery.matches;
    let width = 0;
    let height = 0;
    let frame = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const eased = { x: -9999, y: -9999 };
    let intensity = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;

      for (let col = 0; col < cols; col += 1) {
        const x = col * SPACING + SPACING / 2;

        for (let row = 0; row < rows; row += 1) {
          const y = row * SPACING + SPACING / 2;
          let proximity = 0;

          if (!reduce && intensity > 0.001) {
            const distance = Math.hypot(x - eased.x, y - eased.y);
            if (distance < INFLUENCE) {
              const falloff = 1 - distance / INFLUENCE;
              proximity = falloff * falloff * intensity;
            }
          }

          const radius = BASE_RADIUS + proximity * (PEAK_RADIUS - BASE_RADIUS);
          const alpha = BASE_ALPHA + proximity * (PEAK_ALPHA - BASE_ALPHA);

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(17, 19, 18, ${alpha})`;
          ctx.fill();
        }
      }
    };

    const tick = () => {
      eased.x += (pointer.x - eased.x) * 0.12;
      eased.y += (pointer.y - eased.y) * 0.12;
      intensity += ((pointer.active ? 1 : 0) - intensity) * 0.08;
      draw();

      // Sleep once the field has settled so an idle page costs no frames.
      const settled = !pointer.active && intensity < 0.001;
      if (settled) {
        intensity = 0;
        frame = 0;
        return;
      }

      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;

      if (reduce) {
        draw();
        return;
      }

      if (frame === 0 && (pointer.active || intensity > 0.001)) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (reduce || frame !== 0) return;
      frame = window.requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      wake();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      wake();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      } else if (!reduce && !frame) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const onMotionPreferenceChange = () => {
      reduce = reduceQuery.matches;
      start();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);
    reduceQuery.addEventListener('change', onMotionPreferenceChange);

    resize();
    start();
    draw();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reduceQuery.removeEventListener('change', onMotionPreferenceChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
