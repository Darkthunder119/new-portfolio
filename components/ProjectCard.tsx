import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  offset?: boolean;
}

const ProjectCard = ({ project, offset = false }: ProjectCardProps) => {
  const links = [
    ...(project.liveUrl !== '#'
      ? [{ href: project.liveUrl, label: project.liveLabel ?? 'View' }]
      : []),
    ...(project.githubUrl
      ? [{ href: project.githubUrl, label: 'GitHub' }]
      : []),
  ];

  return (
    <article data-reveal className={`group ${offset ? 'md:mt-24' : ''}`}>
      <div className="overflow-hidden border border-hairline">
        <img
          src={project.imageUrl}
          alt={project.title}
          loading="lazy"
          className="aspect-[16/10] w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h2 className="text-xl font-medium tracking-tight md:text-2xl">
            {project.title}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
            {project.description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
            {project.tags.map((tag) => (
              <li key={tag} className="meta-label">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
