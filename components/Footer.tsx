import React from 'react';
import { CONTACT_INFO } from '../constants';
import { GitHubIcon, LinkedInIcon, EmailIcon } from './IconComponents';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800/50 border-t border-slate-700 mt-12">
      <div className="container mx-auto px-6 py-6 text-center text-slate-400">
        <div className="flex justify-center space-x-6 mb-4">
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 hover:text-teal-400 transition-colors duration-300"
          >
            <GitHubIcon className="h-6 w-6" />
          </a>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 hover:text-teal-400 transition-colors duration-300"
          >
            <LinkedInIcon className="h-6 w-6" />
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            aria-label="Email"
            className="text-slate-400 hover:text-teal-400 transition-colors duration-300"
          >
            <EmailIcon className="h-6 w-6" />
          </a>
        </div>
        <p>&copy; {new Date().getFullYear()} John Doe. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;