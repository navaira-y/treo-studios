import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_SUMMARIES } from '../content/projectSummaries';
import { CallToAction } from '../components/CallToAction';
import { ProjectPreview } from '../components/ProjectPreview';

export const ProjectsPage: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => (
  <div className="w-full bg-white text-petrol">
    <section className="projects-opening studio-container pt-32 sm:pt-40 pb-12">
      <span className="editorial-kicker">TREO / SELECTED PROJECTS</span>
      <div><h1 className="display-title mt-5">The work.<br /><span>And what makes it work.</span></h1><p className="mt-6 max-w-2xl text-slate-600">Browse six project examples by the problem they solve. Each detail page explains the customer journey, daily tasks and the thinking behind the build.</p></div>
    </section>

    <section className="studio-container pb-16 sm:pb-24" aria-label="Project examples">
      <div className="grid gap-6 md:grid-cols-2">
        {PROJECT_SUMMARIES.map((project, index) => (
          <article key={project.id} className="editorial-card rounded-2xl overflow-hidden flex flex-col">
            <a href={`/project/${project.id}`} className="flex flex-col flex-1" onClick={event => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
                event.preventDefault(); onNavigate(`/project/${project.id}`);
              }
            }}>
              <div className="bg-slate-50 border-b border-slate-200 p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4 font-mono text-xs text-slate-500"><span>0{index + 1} / {project.stat.toUpperCase()}</span><ArrowUpRight size={18} aria-hidden="true" /></div>
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-white"><ProjectPreview projectId={project.id} /></div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h2 className="font-display text-2xl">{project.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 flex-1">{project.line}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">View project details <ArrowUpRight size={16} aria-hidden="true" /></span>
              </div>
            </a>
          </article>
        ))}
      </div>
      <p className="mt-6 text-xs text-slate-500">Interface previews are illustrative. BeanPoint and SpamShield use sample data and are labeled as interface concepts.</p>
    </section>
    <CallToAction onNavigate={onNavigate} />
  </div>
);
