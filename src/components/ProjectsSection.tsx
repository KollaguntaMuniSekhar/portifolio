import React from 'react';
import {
  Utensils,
  Server,
  Code2,
  Github,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  const foodProject = PROJECTS[0];

  return (
    <section id="projects" className="py-20 bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-slate-800 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-semibold mb-2 border border-amber-500/20">
              <Utensils className="w-3.5 h-3.5" />
              <span>Full Stack Portfolio Work</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured Software Projects
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-md">
            Structured Java & Web solutions featuring clean database schemas, responsive interfaces, and optimized performance.
          </p>
        </div>

        {/* Featured Project 1: Food Delivery Application */}
        {foodProject && (
          <div className="bg-[#111113] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl mb-12">
            
            {/* Card Title Banner */}
            <div className="p-6 sm:p-8 bg-[#111113] border-b border-zinc-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20 uppercase tracking-wider">
                    Featured Project
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">{foodProject.period}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
                  {foodProject.title}
                </h3>
                <p className="text-sm font-semibold text-sky-400">{foodProject.subtitle}</p>
              </div>
            </div>

            {/* Project Details Grid */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#09090b]">
              <div className="lg:col-span-7 space-y-4">
                <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-bold">
                  Project Overview & Scope
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {foodProject.longDescription}
                </p>

                <div className="space-y-2 pt-2">
                  <h5 className="text-xs font-bold text-sky-400 uppercase tracking-wider">Key Functional Features</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {foodProject.keyFeatures.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#111113] rounded-xl p-5 border border-zinc-800 space-y-4">
                <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-bold flex items-center gap-2">
                  <Server className="w-4 h-4 text-sky-400" />
                  <span>Tech Stack & Architecture</span>
                </h4>

                <div className="flex flex-wrap gap-1.5">
                  {foodProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-semibold bg-[#09090b] text-sky-400 border border-sky-500/20 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="space-y-1.5 pt-2 text-xs text-zinc-300">
                  <p className="font-semibold text-zinc-200">Architecture Highlights:</p>
                  <ul className="list-disc list-inside space-y-1 text-zinc-400 text-[11px]">
                    {foodProject.architecture.map((arch, idx) => (
                      <li key={idx}>{arch}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Additional Projects if any */}
        {PROJECTS.length > 1 && PROJECTS.slice(1).map((project) => (
          <div key={project.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-slate-700 transition-colors">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-amber-400 font-mono font-bold">
                <Code2 className="w-4 h-4" />
                <span>Core Software & Problem Solving</span>
              </div>
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map((st) => (
                  <span
                    key={st}
                    className="px-2 py-0.5 text-[10px] font-semibold bg-slate-900 text-slate-300 border border-slate-800 rounded"
                  >
                    {st}
                  </span>
                ))}
              </div>
            </div>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-bold shrink-0 flex items-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View GitHub Repository</span>
              </a>
            )}
          </div>
        ))}

      </div>
    </section>
  );
};
