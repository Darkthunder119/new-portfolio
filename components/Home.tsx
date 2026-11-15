import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import ToggleScrollButton from './ToggleScrollButton';
import { CONTACT_INFO, PROJECTS, SKILLS_LIST } from '../common/constants';
import { gsap, useGSAP } from '../common/gsap';
import { MOTION_OK, revealOnScroll } from '../common/animations';

const Home = () => {
  const root = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();

      motion.add(
        MOTION_OK,
        () => {
          const intro = gsap.timeline({
            defaults: { ease: 'expo.out', duration: 1.1 },
          });

          intro
            .from('.hero-meta', { autoAlpha: 0, y: 12, duration: 0.6 }, 0.05)
            .from('.hero-line .line-inner', { yPercent: 115, stagger: 0.08 }, 0.15)
            // Scale only: nothing in the hero should be invisible unless its
            // tween runs, otherwise a stalled ticker leaves a blank spot.
            .from('.hero-portrait', { scale: 0.94 }, 0.45)
            .from(
              '.hero-bio',
              { autoAlpha: 0, y: 14, duration: 0.7 },
              0.55
            )
            // One tween for the whole action row. Animating the buttons
            // individually let the stagger leave them at different offsets,
            // which reads as misalignment against the pill.
            .from(
              '.hero-actions',
              { autoAlpha: 0, y: 12, duration: 0.6 },
              0.7
            );

          if (root.current) revealOnScroll(root.current);
        },
        root
      );

      return () => motion.revert();
    },
    { scope: root }
  );

  useEffect(() => {
    if (!copied) return;

    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  const pullTowardPointer = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();

    button.style.setProperty(
      '--pull-x',
      `${(event.clientX - (rect.left + rect.width / 2)) * 0.12}px`
    );
    button.style.setProperty(
      '--pull-y',
      `${(event.clientY - (rect.top + rect.height / 2)) * 0.18}px`
    );
  };

  const releasePointer = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.style.setProperty('--pull-x', '0px');
    event.currentTarget.style.setProperty('--pull-y', '0px');
  };

  return (
    <div ref={root}>
      <section className="mx-auto flex min-h-[86vh] max-w-6xl flex-col justify-center px-6 pb-16 pt-20 md:pt-24">
        <p className="hero-meta meta-label">Software engineer · full-stack</p>

        <h1 className="display mt-6">
          <span className="hero-line line-mask">
            <span className="line-inner">Gurtaj Chhabra</span>
          </span>
          <span className="hero-line line-mask">
            <span className="line-inner display-sub">Software engineer</span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="hero-bio max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
              Accomplished software engineer with a passion for creating
              beautiful, functional, and user-centric web applications.
            </p>

            <div className="hero-actions mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={copyEmail}
                onPointerMove={pullTowardPointer}
                onPointerLeave={releasePointer}
                className="magnetic inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm text-paper"
              >
                {copied ? <FiCheck /> : <FiCopy />}
                {copied ? 'Copied' : CONTACT_INFO.email}
              </button>

              <Link
                to="/projects"
                className="link-underline inline-flex h-11 items-center gap-1.5 text-sm text-ink-soft hover:text-ink"
              >
                View selected work
                <FiArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <img
            src="/images/gurtaj_1-min.jpg"
            alt="Portrait of Gurtaj Chhabra"
            className="hero-portrait order-first h-24 w-24 rounded-full border border-hairline object-cover grayscale transition-all duration-500 hover:grayscale-0 md:order-none md:h-40 md:w-40"
          />
        </div>

        <div className="mt-14">
          <ToggleScrollButton />
        </div>
      </section>

      {/* scroll-mt keeps the section clear of the sticky pill nav. */}
      <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
        <div className="flex items-baseline justify-between border-b border-hairline pb-4">
          <h2 className="meta-label">Toolkit</h2>
          <span className="meta-label">{SKILLS_LIST.length} technologies</span>
        </div>

        <ul>
          {SKILLS_LIST.map((skill, index) => (
            <li
              key={skill.name}
              data-reveal
              className="group border-b border-hairline"
            >
              <div className="flex items-center gap-4 py-4 transition-colors duration-300 group-hover:bg-ink group-hover:text-paper md:gap-6 md:px-3">
                <span className="w-7 font-mono text-[11px] text-muted-strong transition-colors group-hover:text-paper/60">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <skill.icon className="h-5 w-5 shrink-0 text-ink-soft transition-colors group-hover:text-paper" />
                <span className="flex-1 text-lg tracking-tight md:text-xl">
                  {skill.name}
                </span>
                <span className="meta-label transition-colors group-hover:text-paper/60">
                  {skill.category}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex items-baseline justify-between border-b border-hairline pb-4">
          <h2 className="meta-label">Selected work</h2>
          <Link
            to="/projects"
            className="link-underline meta-label hover:text-ink"
          >
            All projects ↗
          </Link>
        </div>

        <div className="mt-10 grid gap-12 md:grid-cols-2">
          {PROJECTS.slice(0, 2).map((project, index) => (
            <Link
              key={project.id}
              to="/projects"
              data-reveal
              className={`group ${index === 1 ? 'md:mt-16' : ''}`}
            >
              <div className="overflow-hidden border border-hairline">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="mt-5 text-2xl font-medium tracking-tight">
                {project.title}
              </h3>
              <p className="mt-1 meta-label">{project.tags.join(' · ')}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
