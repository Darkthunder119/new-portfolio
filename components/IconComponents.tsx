
import React from 'react';

export const GitHubIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.165 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.338 4.695-4.566 4.942.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" />
  </svg>
);

export const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

export const EmailIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M1.946 9.315c.522-.174 1.103-.349 1.729-.523v7.338a2.5 2.5 0 002.5 2.5h10a2.5 2.5 0 002.5-2.5V8.792c.626.174 1.207.349 1.729.523l-1.353 2.684a2.5 2.5 0 01-2.26 1.299H6.84a2.5 2.5 0 01-2.26-1.3l-1.353-2.684z" />
    <path d="M22 6.824a2.5 2.5 0 00-2.5-2.5H4.5A2.5 2.5 0 002 6.824l10 5.238 10-5.238z" />
  </svg>
);

export const ExternalLinkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
  </svg>
);

export const DownloadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
  </svg>
);

export const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// Tech Icons
export const ReactIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor" className={className}>
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
    <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
    </g>
  </svg>
);

export const TypeScriptIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" fill="currentColor" className={className}>
        <path fill="#3178C6" d="M0 0h50v50H0z"/>
        <path fill="#FFF" d="M28.4 20.3h4.4v2.1h-4.4z"/>
        <path fill="#FFF" d="M29.5 29.1h2.2l.2-2.1h-2.5v-1.1h3.4l-.2 3.1h-3.3l-.2 1.8h3.9l-.3 3.1h-5.9zM22.1 20.3h4.4v2.1h-4.4z"/>
        <path fill="#FFF" d="M23.2 29.1h2.2l.2-2.1h-2.5v-1.1h3.4l-.2 3.1h-3.3l-.2 1.8h3.9l-.3 3.1h-5.9z"/>
        <path fill="#FFF" d="M12.3 20.3H21v2.1h-2.1v11.8h-2.2V22.4h-4.4z"/>
    </svg>
);

export const JavaScriptIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" fill="currentColor" className={className}>
        <path fill="#F7DF1E" d="M0 0h50v50H0z"/>
        <path d="M32.6 36.6c.7 1.2 1.8 2.2 3.3 2.2 1.6 0 2.5-.8 2.5-1.9 0-1.4-.9-1.8-2.6-2.6l-.9-.4c-1.8-.8-3-1.8-3-4.2 0-2.3 1.8-4.1 4.5-4.1 2.1 0 3.6.8 4.6 2.6l-2.1 1.3c-.5-.8-1-1.2-1.8-1.2-.8 0-1.3.5-1.3 1.2 0 1 .5 1.4 2.1 2.1l.9.4c2.2.9 3.5 2 3.5 4.5 0 2.8-2.1 4.5-5.1 4.5-3.1 0-4.9-1.7-5.8-3.4l2.2-1.3zM20.2 30.1c0-4.3 2.8-5.9 5.6-5.9 2.1 0 3.3.6 3.9 1.2l-1.8 1.4c-.3-.3-.8-.6-1.5-.6-1.2 0-2 .6-2 2.2v.1h5.8v1.3c0 4.2-2.9 5.9-5.9 5.9-3.2 0-5.1-2.1-5.1-5.4zm4.2 2.3c.7-1.1 1-2.1.2-3.3h-4.7c.1 1.2.7 2.4 1.8 3.1.9.5 2.1.6 2.7.2z"/>
    </svg>
);

// FIX: Removed extraneous closing </tspan> and </text> tags that were causing a JSX parsing error.
export const NodeJsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fill="#339933" d="M11.99 24C5.38 24 0 18.62 0 12S5.38 0 11.99 0C18.61 0 24 5.38 24 12s-5.39 12-12.01 12zM11.99 1.64c-5.71 0-10.35 4.64-10.35 10.36s4.64 10.35 10.35 10.35S22.34 17.71 22.34 12 17.7 1.64 11.99 1.64z"/>
        <path fill="#339933" d="M10.16 17.5h1.61l1.79-2.09L15.3 18h2.03l-4.44-5.16 4.1-4.84h-1.92l-1.63 1.95-1.74-1.95H9.92l4.13 4.86-4.29 5.14z"/>
    </svg>
);

export const TailwindCssIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fill="#38B2AC" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
        <path fill="#38B2AC" d="M15.5 10.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-7 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm3.5 6c-2.48 0-4.5-2.02-4.5-4.5h9c0 2.48-2.02 4.5-4.5 4.5z"/>
    </svg>
);

export const FigmaIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fill="#F24E1E" d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z"/>
        <path fill="#FFFFFF" d="M15 9.375h-3v-3h3v3z"/>
        <path fill="#FF7262" d="M12 12.375h3v-3h-3v3z"/>
        <path fill="#A259FF" d="M12 15.375h3v-3h-3v3z"/>
        <path fill="#1ABCFE" d="M12 9.375a3 3 0 00-3 3v.001a3 3 0 003 3v-6z"/>
        <path fill="#0ACF83" d="M9 12.375a3 3 0 013 3h-3v-3z"/>
    </svg>
);

export const GitIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fill="#F05032" d="M22.95 10.45l-4.4-4.4a1.5 1.5 0 00-2.12 0L8.4 14.1l-2.52-2.52a1.5 1.5 0 00-2.12 0L1.05 14.3a1.5 1.5 0 000 2.12l4.4 4.4a1.5 1.5 0 002.12 0l7.98-7.98 2.52 2.52a1.5 1.5 0 002.12 0l2.71-2.71a1.5 1.5 0 00.05-2.12zM8.07 18.93a1.5 1.5 0 11-2.12-2.12 1.5 1.5 0 012.12 2.12zm8.48-8.48a1.5 1.5 0 11-2.12-2.12 1.5 1.5 0 012.12 2.12z"/>
    </svg>
);

export const NextJsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
      <path d="M12 4a8 8 0 100 16 8 8 0 000-16z" fill="#000"/>
      <path d="M14.5 18H8v-1.5h5V7H8V5.5h8v11z" fill="#fff"/>
    </svg>
);