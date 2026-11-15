import { PROJECTS } from '../common/constants';
import ProjectCard from './ProjectCard';
import { usePageMotion } from '../common/motion';

const Projects = () => {
  const root = usePageMotion<HTMLDivElement>();

  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-16 md:pt-24">
      <div ref={root}>
        <div className="flex items-baseline justify-between border-b border-hairline pb-5">
          <h1 className="text-[clamp(2rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.04em]">
            Selected <span className="display-sub">work</span>
          </h1>
          <span className="meta-label hidden sm:block">
            {PROJECTS.length} projects
          </span>
        </div>

        <div className="mt-12 grid gap-16 md:grid-cols-2 md:gap-10">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              offset={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
