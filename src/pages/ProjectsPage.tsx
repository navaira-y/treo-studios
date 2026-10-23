import React, { useRef, useState } from 'react';
import { sounds } from '../utils/sound';
import { orbitMetrics, useReducedMotion, useScrollProgress, useViewportSize } from '../utils/motion';
import { PROJECT_SUMMARIES } from '../content/projectSummaries';
import { CallToAction } from '../components/CallToAction';
import { ProjectPreview } from '../components/ProjectPreview';
interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}


export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useScrollProgress(containerRef);
  const reduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const { width, height } = useViewportSize();
  const layout = orbitMetrics(width, height);

  // Keep the single full revolution; the nearest story changes along the scroll.
  const spinAngle = reduced ? 0 : scrollProgress * 360;
  const scrollIndex = Math.min(PROJECT_SUMMARIES.length - 1, Math.floor(scrollProgress * PROJECT_SUMMARIES.length));
  const active = PROJECT_SUMMARIES.find((project) => project.id === (focusedId || hoveredId)) || PROJECT_SUMMARIES[scrollIndex];

  const openProject = (id: string) => onNavigate(`/project/${id}`);

  return (
    <div className="w-full bg-white text-petrol">
      <section className="projects-opening studio-container">
        <span className="editorial-kicker">TREO / SELECTED PROJECTS</span>
        <div><h1>The work.<br/><span>And what makes<br/>it work.</span></h1><p>A screen is only part of the story. Explore the customer journeys, daily tasks and decisions behind these projects.<span className="projects-scroll-cue" aria-hidden="true">↓</span></p></div>
      </section>

      <div
        ref={containerRef}
        className="project-orbit-section"
        data-project-orbit
        onMouseMove={(event) => {
          if (layout.mobile || reduced || !window.matchMedia('(pointer: fine)').matches) return;
          setMouseOffset({ x: (event.clientX / width - 0.5) * 10, y: (event.clientY / height - 0.5) * 6 });
        }}
        onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
      >
        <div className="project-orbit-sticky">
          <div className="orbit-stage">
            {PROJECT_SUMMARIES.map((project, index) => {
              const angle = ((index * 60 + spinAngle) * Math.PI) / 180;
              const posX = Math.cos(angle) * layout.radiusX + (layout.mobile ? 0 : mouseOffset.x);
              const posY = Math.sin(angle) * layout.radiusY + (layout.mobile ? 0 : mouseOffset.y);
              const isApp = project.id === 'acelt-app';
              return (
                <div
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${project.name}. ${project.line} Open the project.`}
                  data-project-tile={project.id}
                  data-active={active.id === project.id}
                  className="orbit-tile"
                  onClick={() => openProject(project.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      openProject(project.id);
                    }
                  }}
                  onFocus={() => setFocusedId(project.id)}
                  onBlur={() => setFocusedId(null)}
                  onMouseEnter={() => { sounds.playHover(); setHoveredId(project.id); }}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    width: isApp ? layout.appWidth : layout.tileWidth,
                    height: isApp ? layout.appHeight : layout.tileHeight,
                    transform: `translate3d(${posX}px, ${posY}px, 0) translate(-50%, -50%)`,
                  }}
                >
                  <div className="orbit-screen" aria-hidden="true"><ProjectPreview projectId={project.id} mini /></div>
                  <span className="orbit-project-name">{project.name}</span>
                </div>
              );
            })}
          </div>
          <p className="orbit-instruction">Scroll to rotate. Select a project to see how it works.</p>
        </div>
      </div>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="project-quick-links" aria-label="All projects">{PROJECT_SUMMARIES.map(project => <button key={project.id} onClick={() => openProject(project.id)}>{project.name}<span aria-hidden="true">↗</span></button>)}</div>

      </section>
      <CallToAction onNavigate={onNavigate} />
    </div>
  );
};
