import type { ComponentType } from 'react';

export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveUrl: string;
  githubUrl?: string;
}

export interface Skill {
  name: string;
  category: string;
  icon: ComponentType<{ className?: string }>;
}
