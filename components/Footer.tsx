import { useRef } from 'react';
import { CONTACT_INFO } from '../common/constants';
import { gsap, SplitText, useGSAP } from '../common/gsap';
import { MOTION_OK } from '../common/animations';

const SOCIALS = [
  { label: 'GitHub', href: CONTACT_INFO.github },
  { label: 'LinkedIn', href: CONTACT_INFO.linkedin },
  { label: 'Email', href: `mailto:${CONTACT_INFO.email}` },
];

const Footer = () => {
  const root = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();

      motion.add(
        MOTION_OK,
        () => {
          if (!nameRef.current) return;

          const split = SplitText.create(nameRef.current, { type: 'chars' });

          gsap.from(split.chars, {
            yPercent: 110,
            autoAlpha: 0,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.02,
            scrollTrigger: {
              trigger: nameRef.current,
              start: 'top 92%',
              once: true,
            },
          });

          return () => split.revert();
        },
        root
      );

      return () => motion.revert();
    },
    { scope: root }
  );

  return (
    <footer ref={root} className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="meta-label">Let's build something</p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="link-underline mt-2 inline-block text-lg tracking-tight"
            >
              {CONTACT_INFO.email}
            </a>
          </div>

          <ul className="flex gap-6">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-sm text-ink-soft hover:text-ink"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 overflow-hidden">
          <span ref={nameRef} className="footer-name block whitespace-nowrap">
            Gurtaj Chhabra
          </span>
        </div>

        <p className="meta-label mt-6">
          © {new Date().getFullYear()} Gurtaj Chhabra
        </p>
      </div>
    </footer>
  );
};

export default Footer;
