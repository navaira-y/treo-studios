import React, { useRef, useState } from 'react';
import { sounds } from '../utils/sound';
import { orbitMetrics, useReducedMotion, useScrollProgress, useViewportSize } from '../utils/motion';
import { PROJECT_SUMMARIES } from '../content/projectSummaries';
import { CallToAction } from '../components/CallToAction';
import { Reveal } from '../components/Reveal';
import {
  ValeryResidencesScreen,
  AceltMobileScreen,
  AceltSupervisorScreen,
  PharmaCoreScreen,
  BeanPointDemandScreen,
  SpamShieldScreen,
} from '../components/ProjectScreens';

interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}

const SCREENS = [ValeryResidencesScreen, AceltMobileScreen, AceltSupervisorScreen, PharmaCoreScreen, BeanPointDemandScreen, SpamShieldScreen];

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
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 sm:pt-40 pb-12 sm:pb-20">
        <span className="editorial-kicker">Selected work</span>
        <Reveal mask><h1 className="display-title mt-4">What we have put into use.</h1></Reveal>
        <Reveal><p className="editorial-body mt-6 max-w-2xl text-slate-600">Web platforms, customer apps, internal tools and automation. Explore the build behind each screen and the work it was designed to support.</p></Reveal>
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
            <div className="orbit-readout" data-orbit-readout aria-live="polite" aria-atomic="true">
              <h2>{active.name}</h2>
              <p>{active.line}</p>
              <span>{active.stat}</span>
            </div>
            {PROJECT_SUMMARIES.map((project, index) => {
              const angle = ((index * 60 + spinAngle) * Math.PI) / 180;
              const posX = Math.cos(angle) * layout.radiusX + (layout.mobile ? 0 : mouseOffset.x);
              const posY = Math.sin(angle) * layout.radiusY + (layout.mobile ? 0 : mouseOffset.y);
              const isApp = project.id === 'acelt-app';
              const Screen = SCREENS[index];
              return (
                <div
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${project.name}. ${project.line} ${project.stat}. Open the project.`}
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
                  <div className="orbit-screen" aria-hidden="true"><Screen mini /></div>
                </div>
              );
            })}
          </div>
          <p className="orbit-instruction">Scroll to explore. Choose a screen to read the build.</p>
        </div>
      </div>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <p className="studio-limitation">These are shipped builds, not a template catalogue; your workflow still needs its own map.</p>
      </section>
      <CallToAction onNavigate={onNavigate} />
    </div>
  );
};
