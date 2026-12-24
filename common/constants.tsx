import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiSnowflake,
  SiNextdotjs,
  SiNodedotjs,
  SiTailwindcss,
  SiFigma,
  SiGit,
  SiFastapi,
} from 'react-icons/si';
import { FaDatabase } from 'react-icons/fa';
import type { Project, Skill } from '../types';

export const SKILLS_LIST: Skill[] = [
  { name: 'React', category: 'Frontend', icon: SiReact },
  { name: 'TypeScript', category: 'Language', icon: SiTypescript },
  { name: 'JavaScript', category: 'Language', icon: SiJavascript },
  { name: 'Python', category: 'Language', icon: SiPython },
  { name: 'SQL', category: 'Data', icon: FaDatabase },
  { name: 'Snowflake', category: 'Data', icon: SiSnowflake },
  { name: 'Next.js', category: 'Framework', icon: SiNextdotjs },
  { name: 'Node.js', category: 'Backend', icon: SiNodedotjs },
  { name: 'Tailwind CSS', category: 'Styling', icon: SiTailwindcss },
  { name: 'Figma', category: 'Design', icon: SiFigma },
  { name: 'Git', category: 'Tooling', icon: SiGit },
  { name: 'FastAPI', category: 'Backend', icon: SiFastapi },
];

export const CONTACT_INFO = {
  email: 'gurtajchhabra@gmail.com',
  linkedin: 'https://linkedin.com/in/gurtajchhabra',
  github: 'https://github.com/Darkthunder119',
  resumeUrl:
    'https://drive.google.com/uc?export=download&id=1-OHs-mIKiKGdG0yst8nLDy4yd5SsvbSX',
};

export const PROJECTS: Project[] = [
  {
    id: 0,
    title: 'SchedulEase - Full Stack Booking Platform',
    description:
      'An appointment booking platform where users and clients can book and view appointments. The app uses PostgreSQL for the database, FastAPI for the backend, and Next.js for the frontend.',
    imageUrl: '/images/gurtaj_1-mini.png',
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    liveUrl: 'https://schedulease.zaphodigital.xyz/',
  },
  {
    id: 1,
    title: 'Tether',
    description:
      'A Kanban-style task management application with drag-and-drop functionality, user authentication, and real-time updates using AI for logically tracking changes and creating tickets.',
    imageUrl: '/images/gurtaj_2-min.png',
    tags: ['Next.js', 'TypeScript', 'GraphQL', 'MongoDB'],
    liveUrl: 'https://tethermsft.web.app',
  },
  {
    id: 2,
    title: 'Portfolio Website',
    description:
      'This very portfolio website, designed to be clean, modern, and fully responsive. A personal space to showcase my work and skills.',
    imageUrl: '/images/portfolio_1-min.png',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: '#',
  },
  {
    id: 3,
    title: 'TideClock',
    description:
      'A Chrome extension that shows DeepSeek API peak and off-peak pricing at a glance — green when off-peak (half price), red when peak — with live rates, a 24-hour tide curve, and status uptime in your local timezone.',
    imageUrl: '/images/tideclock-min.png',
    tags: ['Chrome Extension', 'JavaScript', 'DeepSeek API', 'Manifest V3'],
    liveUrl:
      'https://chromewebstore.google.com/detail/edglfljbllnfhbjgjjfjocmefgfkpmne',
    liveLabel: 'Chrome Web Store',
  },
];
