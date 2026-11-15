import { useRef } from 'react';
import { CONTACT_INFO } from '../common/constants';
import { MdEmail } from 'react-icons/md';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { gsap, useGSAP } from '../common/gsap';
import { MOTION_OK, introPage, revealOnScroll } from '../common/animations';

const Contact = () => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();

      motion.add(
        MOTION_OK,
        () => {
          introPage(root.current);
          if (root.current) revealOnScroll(root.current);
        },
        root
      );

      return () => motion.revert();
    },
    { scope: root }
  );

  const contactMethods = [
    {
      name: 'Email',
      icon: MdEmail,
      value: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
    },
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      value: 'gurtajchhabra',
      href: CONTACT_INFO.linkedin,
    },
    {
      name: 'GitHub',
      icon: FaGithub,
      value: 'Darkthunder119',
      href: CONTACT_INFO.github,
    },
  ];

  return (
    <section className="mx-auto max-w-3xl px-6 pb-24 pt-16 md:pt-24">
      <div ref={root}>
        <h1 className="text-[clamp(2rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.04em]">
          Get in <span className="display-sub">touch</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of an amazing team.
        </p>

        <div className="mt-14 border-t border-hairline">
          {contactMethods.map((method) => (
            <a
              key={method.name}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              className="group flex items-center gap-5 border-b border-hairline py-6"
            >
              <method.icon className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-accent" />
              <div className="flex-1">
                <p className="meta-label">{method.name}</p>
                <p className="mt-1 text-lg tracking-tight">{method.value}</p>
              </div>
              <FiArrowUpRight className="h-5 w-5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </a>
          ))}
        </div>

        <a
          href={CONTACT_INFO.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          className="mt-12 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm text-paper"
        >
          Download resume
          <FiArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};

export default Contact;
