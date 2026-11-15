import { CONTACT_INFO } from '../common/constants';
import { gsap, SplitText } from '../common/gsap';
import { MOTION, usePageMotion } from '../common/motion';

const SOCIALS = [
  { label: 'GitHub', href: CONTACT_INFO.github },
  { label: 'LinkedIn', href: CONTACT_INFO.linkedin },
  { label: 'Email', href: `mailto:${CONTACT_INFO.email}` },
];

const Footer = () => {
  const root = usePageMotion<HTMLElement>({
    intro: false,
    reveal: false,
    animate: (scope) => {
      const name = scope.querySelector<HTMLElement>('.footer-name');
      if (!name) return;

      const split = SplitText.create(name, { type: 'chars' });

      gsap.from(split.chars, {
        yPercent: 110,
        autoAlpha: 0,
        duration: MOTION.duration.hero,
        ease: MOTION.ease.expo,
        stagger: MOTION.hero.charStagger,
        scrollTrigger: {
          trigger: name,
          start: MOTION.reveal.start,
          once: true,
        },
      });

      return () => split.revert();
    },
  });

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
          <span className="footer-name block whitespace-nowrap">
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
