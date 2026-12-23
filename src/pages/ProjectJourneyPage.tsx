import React from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { DEDICATED_PROJECTS } from '../content/projectJourneys';
import { PROJECT_SUMMARIES } from '../content/projectSummaries';
import { ProjectPreview } from '../components/ProjectPreview';
import { CallToAction } from '../components/CallToAction';

export const ProjectJourneyPage: React.FC<{ projectId: string; onNavigate: (page: string) => void }> = ({ projectId, onNavigate }) => {
  const project = DEDICATED_PROJECTS[projectId] || DEDICATED_PROJECTS['acelt-app'];
  const summary = PROJECT_SUMMARIES.find(item => item.id === project.id) || PROJECT_SUMMARIES[0];
  const projectLink = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      event.preventDefault(); onNavigate(path);
    }
  };

  return (
    <div className="project-journey w-full bg-[#FAF8F5] text-slate-900">
      <nav className="pt-28 sm:pt-32 pb-4 max-w-6xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200" aria-label="Project navigation">
        <a href="/projects" onClick={event => projectLink(event, '/projects')} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-xs font-mono font-bold text-petrol"><ArrowLeft className="w-4 h-4" /> BACK TO ALL PROJECTS</a>
        <div className="journey-switcher flex items-center gap-2 overflow-x-auto py-1 font-mono text-xs scrollbar-none">
          <span className="text-slate-400 font-bold shrink-0">PROJECTS:</span>
          {PROJECT_SUMMARIES.map(item => <a key={item.id} href={`/project/${item.id}`} onClick={event => projectLink(event, `/project/${item.id}`)} className={`px-2.5 py-1 rounded-md whitespace-nowrap ${item.id === project.id ? 'bg-petrol text-white' : 'bg-white text-slate-700 border border-slate-200'}`}>{item.name}</a>)}
        </div>
      </nav>

      <article className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <header className="max-w-3xl">
          <span className="editorial-kicker">{project.label}</span>
          <h1 className="display-title mt-5">{summary.name}: {project.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">{project.lede}</p>
          <p className="mt-4 text-xs font-mono text-slate-500">PROJECT EXAMPLE · {project.category}</p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <section className="editorial-card rounded-2xl p-6 sm:p-8">
            <span className="editorial-kicker">THE BUSINESS PROBLEM</span>
            <h2 className="mt-4 font-display text-2xl">What needed to work better</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">{project.businessRequirements}</p>
            <h3 className="mt-8 font-display text-xl">The outcome</h3>
            <p className="mt-3 text-slate-600 leading-relaxed">{project.result}</p>
          </section>
          <section className="editorial-card rounded-2xl p-6 sm:p-8">
            <span className="editorial-kicker">WHAT WE WOULD DELIVER</span>
            <ul className="mt-5 space-y-3">
              {project.coreDeliverables.map(item => <li key={item} className="flex gap-3 text-sm text-slate-600"><CheckCircle2 size={18} className="shrink-0 text-petrol" aria-hidden="true" />{item}</li>)}
            </ul>
            {project.techStack.length > 0 && <p className="mt-6 text-xs font-mono text-slate-500">TECHNOLOGY: {project.techStack.join(' · ')}</p>}
          </section>
        </div>

        <section className="mt-16" aria-labelledby="journey-heading">
          <span className="editorial-kicker">THE CUSTOMER &amp; TEAM JOURNEY</span>
          <h2 id="journey-heading" className="section-title mt-3">From the first task to the final result.</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {project.stops.map(stop => (
              <li key={stop.id} className="editorial-card rounded-xl p-6">
                <div className="flex items-center justify-between font-mono text-xs text-slate-500"><span>{stop.stepNum} / {stop.node.toUpperCase()}</span><span>{stop.metric}</span></div>
                <h3 className="mt-4 font-display text-xl">{stop.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{stop.body}</p>
                <p className="mt-4 text-xs font-mono text-petrol">{stop.guard}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16" aria-labelledby="preview-heading">
          <div className="max-w-2xl">
            <span className="editorial-kicker">INTERFACE PREVIEW</span>
            <h2 id="preview-heading" className="section-title mt-3">A closer look at the project.</h2>
            <p className="mt-4 text-slate-600">Values shown belong to the preview, not measured business results. Illustrative interfaces use sample data.</p>
          </div>
          <div className="mt-8 w-full rounded-2xl overflow-hidden shadow-xl border border-slate-300 bg-white"><ProjectPreview projectId={project.id} /></div>
        </section>

        <div className="mt-12 flex flex-wrap gap-3">
          <a href="/contact" onClick={event => projectLink(event, '/contact')} className="btn-petrol inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm">Discuss a similar project <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href="/projects" onClick={event => projectLink(event, '/projects')} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm">Back to all projects</a>
        </div>
      </article>
      <CallToAction onNavigate={onNavigate} />
    </div>
  );
};
