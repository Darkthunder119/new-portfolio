import React, { useCallback } from 'react';
import ToggleScrollButton from './ToggleScrollButton';
import { Link } from 'react-router-dom';
import { SKILLS_LIST } from '../common/constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <section className="w-full py-12 md:py-24 lg:py-32 relative">
        <div className="grid items-center justify-center gap-4 px-4 md:px-6">
          <div className="space-y-3">
            <img
              src="/images/gurtaj_1-min.jpg"
              alt="Profile"
              className="rounded-full w-32 h-32 mx-auto mb-4 border-4 border-teal-500 shadow-lg"
            />
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">
              Gurtaj Chhabra
            </h1>
            <p className="mx-auto max-w-[600px] text-slate-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Accomplished Software Engineer with a passion for creating
              beautiful, functional, and user-centric web applications.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 justify-center mt-4">
            <Link
              to="/projects"
              className="inline-flex h-10 items-center justify-center rounded-md bg-teal-500 px-8 text-sm font-medium text-white shadow transition-colors hover:bg-teal-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-600"
            >
              View My Work
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-10 items-center justify-center rounded-md border border-slate-700 bg-transparent px-8 text-sm font-medium text-slate-300 shadow-sm transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-700"
            >
              Get in Touch
            </Link>
          </div>
          {/* Scroll-down arrow to reveal skills section (bottom-center) */}
          <div className="absolute left-1/2 bottom-6 transform -translate-x-1/2 z-10">
            {/* Toggle arrow: points down when above skills, up when skills are visible */}
            <ToggleScrollButton />
          </div>
        </div>
      </section>

      <section id="skills" className="w-full py-12 md:py-24 border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter text-center mb-10">
            My Skills
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {SKILLS_LIST.map((skill) => (
              <div
                key={skill.name}
                className="flex flex-col items-center gap-2 group"
              >
                <skill.icon className="w-12 h-12 text-slate-500 group-hover:text-teal-400 transition-colors duration-300" />
                <span className="text-sm text-slate-400 group-hover:text-white transition-colors duration-300">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
