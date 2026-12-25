import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CallToAction } from '../components/CallToAction';
import { ProjectPreview } from '../components/ProjectPreview';
import { ScrollLine } from '../components/ScrollLine';
import { PROJECT_SUMMARIES } from '../content/projectSummaries';

export const ProjectsPage: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => (
  <div className="treo-page">
    <ScrollLine
      label="projects"
      nodes={[
        { label: 'Examples', at: 0.08, x: 84 },
        { label: 'Journeys', at: 0.48, x: 16 },
        { label: 'Next step', at: 0.9, x: 82 },
      ]}
    >
      <section className="treo-page-hero" aria-labelledby="projects-heading">
        <div className="studio-container">
          <span className="editorial-kicker">PROJECT EXAMPLES</span>
          <h1 id="projects-heading">The work, and what makes it work.</h1>
          <p className="treo-page-lead">Browse project examples by the problem they solve. Each detail page explains the customer journey, daily tasks and thinking behind the build.</p>
          <p className="treo-sample-note">Interface previews are illustrative. Sample data is labelled where it is used. These examples show capability and approach, not measured client results.</p>
        </div>
      </section>

      <section className="treo-section treo-projects" aria-label="Project examples">
        <div className="studio-container">
          <div className="treo-project-grid">
            {PROJECT_SUMMARIES.map((project, index) => (
              <article key={project.id} className="treo-project-card">
                <a
                  href={`/project/${project.id}`}
                  onClick={(event) => {
                    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
                      event.preventDefault();
                      onNavigate(`/project/${project.id}`);
                    }
                  }}
                >
                  <div className="treo-project-preview">
                    <div className="treo-project-meta"><span>0{index + 1} / {project.stat}</span><ArrowUpRight size={18} aria-hidden="true" /></div>
                    <div className="treo-project-frame"><ProjectPreview projectId={project.id} /></div>
                  </div>
                  <div className="treo-project-copy">
                    <h2>{project.name}</h2>
                    <p>{project.line}</p>
                    <span>View project details <ArrowUpRight size={16} aria-hidden="true" /></span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CallToAction onNavigate={onNavigate} heading="Have a workflow like these?" />
    </ScrollLine>
  </div>
);
