import React from 'react';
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
  { name: 'React', icon: SiReact },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'Python', icon: SiPython },
  { name: 'SQL', icon: FaDatabase },
  { name: 'Snowflake', icon: SiSnowflake },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Figma', icon: SiFigma },
  { name: 'Git', icon: SiGit },
  {name: 'FastAPI', icon: SiFastapi},
];

export const CONTACT_INFO = {
  email: 'gurtajchhabra@gmail.com',
  linkedin: 'https://linkedin.com/in/gurtajchhabra',
  github: 'https://github.com/Darkthunder119',
  resumeUrl:
    'https://drive.google.com/uc?export=download&id=13w-XqTviYyh7PU02ElqR1KfIPPfvRNpK',
};

export const PROJECTS: Project[] = [
  {
    id: 0,
    title: 'Full Stack Booking Platform',
    description:
      'A medical appointment booking platform where users and doctors can book and view appointments. The app uses PostgreSQL for the database, FastAPI for the backend, and Next.js for the frontend.',
    imageUrl: '/images/gurtaj_2-min.png',
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    liveUrl: 'https://decoda-booking.vercel.app',
  },
  {
    id: 1,
    title: 'Tether',
    description:
      'A Kanban-style task management application with drag-and-drop functionality, user authentication, and real-time updates using AI for logically tracking changes and creating tickets.',
    imageUrl: 'https://picsum.photos/seed/project3/600/400',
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
];
