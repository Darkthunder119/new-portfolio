import React from 'react';
import { CONTACT_INFO } from '../common/constants';
import { MdEmail } from 'react-icons/md';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { FiDownload } from 'react-icons/fi';

const Contact: React.FC = () => {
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
    <section className="py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">
          Get In Touch
        </h2>
        <p className="text-slate-400 mb-10">
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of an amazing team. Feel free to reach out.
        </p>

        <div className="space-y-6">
          {contactMethods.map((method) => (
            <a
              key={method.name}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center p-4 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors duration-300 w-full text-left"
            >
              <method.icon className="w-8 h-8 text-teal-400 mr-4" />
              <div>
                <p className="font-semibold text-white">{method.name}</p>
                <p className="text-slate-400">{method.value}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12">
          <a
            href={CONTACT_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-md bg-teal-500 px-8 text-base font-medium text-white shadow transition-colors hover:bg-teal-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-600"
          >
            <FiDownload className="w-5 h-5 mr-2" />
            Download My Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
