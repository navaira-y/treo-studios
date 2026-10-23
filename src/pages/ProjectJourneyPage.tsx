import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { DEDICATED_PROJECTS, DedicatedProject } from '../content/projectJourneys';
import { sounds } from '../utils/sound';
import { useReducedMotion } from '../utils/motion';
import { ProjectPreview } from '../components/ProjectPreview';
import { CallToAction } from '../components/CallToAction';
import { PROJECT_SUMMARIES } from '../content/projectSummaries';
const SOLUTION_NOTES: Record<string, { title: string; body: string; decisions: [string, string][] }> = {
  'valery-residences': { title: 'Make the next decision easier.', body: 'A property site needs to help someone move from interest to a useful conversation. The structure connects the spaces, the details and the enquiry.', decisions: [['Show the place', 'Give visitors a visual starting point before asking them to read the details.'], ['Help them compare', 'Keep floor plans and property information close to the browsing journey.'], ['Give interest a next step', 'Make the route to a tour enquiry clear when a visitor is ready.']] },
  'acelt-app': { title: 'Give practice a clear direction.', body: 'Learning tools work better when people can see what to do next. This project connects practice, testing and feedback into one learning journey.', decisions: [['Start with a task', 'Make practice easy to find and return to.'], ['Make progress visible', 'Connect test results to the learner’s ongoing activity.'], ['Keep the journey together', 'Bring learning material and timed practice into the same app.']] },
  'acelt-admin': { title: 'Build for the people behind the lessons.', body: 'A learning app also needs a practical way to manage its content. The instructor workflow deserves the same attention as the student experience.', decisions: [['Organise the content', 'Give lessons and test material a clear home.'], ['Support everyday updates', 'Keep recurring content tasks in an interface designed for instructors.'], ['Connect both sides', 'Treat administration as part of the learning product, rather than an afterthought.']] },
  'pharmacore-pos': { title: 'One sale. Connected records.', body: 'The useful part of a sales system is what happens around the transaction. Item lookup, billing and stock belong in a connected workflow.', decisions: [['Keep the counter focused', 'Put item selection and billing information near the task at hand.'], ['Connect the records', 'Bring the inventory record into the same operational process as the sale.'], ['Make activity reviewable', 'Use receipts and sales views to make recorded transactions easier to follow.']] },
  'beanpoint-sales': { title: 'Turn sales records into better questions.', body: 'A total alone does not explain a business. The analysis brings sales and costs together so a cafe can examine what is selling and what sits behind it.', decisions: [['Start with the decision', 'Focus the analysis on menu, cost and ordering questions.'], ['Look beyond revenue', 'Compare sales activity with the costs behind the items.'], ['Keep the evidence visible', 'Make the reasoning traceable to the records used in the analysis.']] },
  'spamshield-nlp': { title: 'Let the model sort. Keep the judgement checkable.', body: 'Classification is useful when its mistakes can be understood. This project treats evaluation and review as part of the workflow, rather than assuming a prediction is correct.', decisions: [['Define a narrow job', 'Use text classification to help sort messages.'], ['Evaluate the mistakes', 'Review the model’s predictions against labelled examples.'], ['Leave room for review', 'Treat the output as a prediction, not a guarantee or a final security decision.']] },
};

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
const smoothstep = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

interface ProjectJourneyPageProps {
  projectId: string;
  onNavigate: (page: string) => void;
}

export const ProjectJourneyPage: React.FC<ProjectJourneyPageProps> = ({ projectId, onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const reduced = useReducedMotion();
  const compactFlow = reduced;

  // Fallback to acelt-app if invalid id
  const project: DedicatedProject = DEDICATED_PROJECTS[projectId] || DEDICATED_PROJECTS['acelt-app'];
  const layout = project.layout;
  const stops = project.stops;
  const stopCount = stops.length;
  const allProjectKeys = Object.keys(DEDICATED_PROJECTS);

  // Pinned timeline scroll logic: Zoom in on first scroll, pan stop-by-stop, zoom out on finish
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !layout) return;

    const canvas = section.querySelector<HTMLElement>('[data-flow-canvas]');
    const nodes = Array.from(section.querySelectorAll<SVGGElement>('[data-map-node]'));
    const wires = Array.from(section.querySelectorAll<SVGGElement>('[data-wire]'));
    const panels = Array.from(section.querySelectorAll<HTMLElement>('[data-panel]'));
    const counter = section.querySelector<HTMLElement>('[data-flow-counter]');
    const meter = section.querySelector<HTMLElement>('[data-flow-meter]');
    if (!canvas) return;

    if (compactFlow) {
      canvas.style.setProperty('--fx', '.5');
      canvas.style.setProperty('--fy', '.5');
      canvas.style.setProperty('--zoom', '1');
      panels.forEach(panel => { panel.style.setProperty('--panel-focus', '1'); panel.removeAttribute('aria-hidden'); });
      const observer = new IntersectionObserver(entries => {
        const entry = entries.find(item => item.isIntersecting && item.target.getAttribute('data-panel') === 'stop');
        if (!entry) return;
        const index = Number(entry.target.getAttribute('data-index'));
        setActiveStepIndex(index);
        nodes.forEach((node, i) => node.style.setProperty('--node-focus', i === index ? '1' : '.15'));
        if (counter) counter.textContent = String(index + 1).padStart(2,'0') + ' / ' + String(stopCount).padStart(2,'0');
      }, { rootMargin: '-35% 0px -30% 0px', threshold: 0 });
      panels.forEach(panel => observer.observe(panel));
      return () => observer.disconnect();
    }

    const centres = layout.nodes.map((node) => [node.x + node.w / 2, node.y + node.h / 2] as const);
    const fraction = ([x, y]: readonly [number, number]) => [
      (x - layout.originX) / layout.width,
      (y - layout.originY) / layout.height,
    ];
    const wide = fraction(layout.centre);
    const units = 1 + stopCount + 1.6;
    const targetZoom = window.innerWidth < 1024 ? 1.45 : 1.95;

    let frame = 0;
    let active = true;
    let shown = 0;
    let resume = true;
    const EASE_RATE = 14;
    const easeFor = (dt: number) => 1 - Math.exp(-EASE_RATE * dt);

    const read = (force = false) => {
      const rect = section.getBoundingClientRect();
      if (!force && (rect.bottom < -80 || rect.top > window.innerHeight + 80)) return null;
      const progress = clamp01(-rect.top / Math.max(1, rect.height - window.innerHeight));
      return progress * units;
    };

    const draw = (t: number) => {
      // 1. ZOOM LOGIC:
      // When t < 0.5: overview mode (wideBlend = 1, zoom = 1.0)
      // When t moves 0.5 -> 1.0: zooms IN dramatically onto Stop 1 (wideBlend goes 1 -> 0, zoom -> targetZoom)
      // When 1.0 <= t < 1.0 + stopCount: zoomed IN, panning node to node following the traveling light
      // When t passes 1.0 + stopCount: after moves > 0 -> wideBlend goes 0 -> 1 -> zooms OUT back to overview!
      const zoomIn = smoothstep((t - 0.35) / 0.65);
      const after = Math.max(0, t - (1 + stopCount));
      const wideBlend = t < 1 ? 1 - zoomIn : smoothstep((after - 0.25) / 0.85);

      let focusIndex = 0;
      let travel = 0;
      if (t >= 1 && t < 1 + stopCount) {
        const local = t - 1;
        const current = Math.min(stopCount - 1, Math.floor(local));
        const within = local - current;
        travel = current >= stopCount - 1 ? 0 : smoothstep((within - 0.65) / 0.35);
        focusIndex = current + travel;
      } else if (t >= 1 + stopCount) {
        focusIndex = stopCount - 1;
      }

      const currentInt = Math.min(stopCount - 1, Math.max(0, Math.round(focusIndex)));
      setActiveStepIndex(currentInt);

      const low = Math.min(stopCount - 1, Math.floor(focusIndex));
      const high = Math.min(stopCount - 1, low + 1);
      const blend = focusIndex - low;
      const centre = [
        centres[low][0] + (centres[high][0] - centres[low][0]) * blend,
        centres[low][1] + (centres[high][1] - centres[low][1]) * blend,
      ];
      const focus = fraction([centre[0], centre[1]]);
      const fx = focus[0] + (wide[0] - focus[0]) * wideBlend;
      const fy = focus[1] + (wide[1] - focus[1]) * wideBlend;

      canvas.style.setProperty('--fx', fx.toFixed(4));
      canvas.style.setProperty('--fy', fy.toFixed(4));
      // Zoom formula: 1.0 at wide overview, targetZoom when focused
      const computedZoom = 1 + (targetZoom - 1) * (1 - wideBlend);
      canvas.style.setProperty('--zoom', (computedZoom * (1 - Math.sin(Math.PI * travel) * 0.05)).toFixed(4));

      // Nodes focus & halo glow
      nodes.forEach((node, i) => {
        const dist = Math.abs(i - focusIndex);
        const prominence = Math.max(wideBlend * 0.4, clamp01(1 - dist * 0.85));
        node.style.setProperty('--node-focus', prominence.toFixed(3));
      });

      // Wires lighting up with trace and traveling spark
      wires.forEach((wire, k) => {
        const local = t - 1 - k;
        const lit = local >= 1 ? 1 : clamp01(smoothstep((local - 0.45) / 0.45));
        const trace = wire.querySelector<SVGPathElement>('[data-wire-trace]');
        const spark = wire.querySelector<SVGPathElement>('[data-wire-spark]');
        if (trace) trace.style.strokeDashoffset = `${((1 - lit) * 100).toFixed(2)}`;
        if (spark) {
          spark.style.strokeDashoffset = `${(7 - lit * 107).toFixed(2)}`;
          spark.style.opacity = (4 * lit * (1 - lit)).toFixed(3);
        }
      });

      // Panels crossfading on right
      panels.forEach((panel) => {
        const kind = panel.dataset.panel;
        let pFocus: number;
        if (kind === 'intro') {
          pFocus = 1 - smoothstep((t - 0.45) / 0.55);
        } else if (kind === 'result') {
          pFocus = smoothstep((t - (1 + stopCount)) / 0.55);
        } else {
          const idx = Number(panel.dataset.index);
          const distance = Math.abs(t - (1 + idx + 0.42));
          pFocus = 1 - smoothstep((distance - 0.28) / 0.5);
        }
        panel.style.setProperty('--panel-focus', clamp01(pFocus * pFocus).toFixed(3));
        panel.setAttribute('aria-hidden', String(pFocus < .5));
      });

      if (counter) counter.textContent = `${String(currentInt + 1).padStart(2, '0')} / ${String(stopCount).padStart(2, '0')}`;
      if (meter) meter.style.setProperty('--meter-progress', clamp01((t - 0.8) / stopCount).toFixed(3));
    };

    let last = 0;
    const tick = (now: number) => {
      frame = 0;
      if (!active) return;
      const next = read();
      if (next === null) {
        resume = true;
        return;
      }
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      if (resume) {
        resume = false;
        shown = next;
        draw(shown);
        return;
      }
      const delta = next - shown;
      if (Math.abs(delta) < 0.001) {
        shown = next;
        draw(shown);
        return;
      }
      shown += delta * easeFor(dt);
      draw(shown);
      frame = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!active || frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    shown = read(true) ?? 0;
    draw(shown);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [layout, stopCount, compactFlow]);


  return (
    <div className="project-journey w-full bg-[#FAF8F5] text-slate-900 selection:bg-peach selection:text-petrol" data-compact-flow={compactFlow}>
      
      {/* 1. TOP HEADER & PROMINENT BACK BUTTON */}
      <nav className="pt-28 sm:pt-32 pb-4 max-w-6xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200">
        
        {/* Prominent Back Button */}
        <button
          onClick={() => {
            sounds.playClick();
            onNavigate('/projects');
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-xs font-mono font-bold text-petrol hover:bg-slate-50 hover:border-petrol transition-all shadow-sm group"
        >
          <ArrowLeft className="w-4 h-4 text-[#E28B6D] group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO ALL PROJECTS</span>
        </button>

        {/* Project Switcher Bar */}
        <div className="journey-switcher flex items-center gap-2 overflow-x-auto py-1 font-mono text-xs scrollbar-none">
          <span className="text-slate-400 font-bold shrink-0">PROJECTS:</span>
          {allProjectKeys.map((key) => {
            const p = DEDICATED_PROJECTS[key];
            const isCurrent = key === project.id;
            return (
              <button
                key={key}
                onClick={() => {
                  sounds.playClick();
                  onNavigate(`/project/${key}`);
                }}
                className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-all ${
                  isCurrent
                    ? 'bg-petrol text-white font-bold shadow-sm'
                    : 'bg-white hover:bg-slate-200/80 text-slate-700 border border-slate-200'
                }`}
              >
                {p.number} · {PROJECT_SUMMARIES.find((summary) => summary.id === key)?.name}
              </button>
            );
          })}
        </div>

      </nav>

      {/* 2. THE SCROLL-BASED FLOWCHART WORKFLOW SECTION (EXACT CLAUSEANDCODE & RECORDING 2026-10-09 125201.mp4 ARCHITECTURE) */}
      <article
        ref={sectionRef}
        className="journey-flow relative w-full h-[320vh] bg-[#FAF8F5]"
      >
        {/* Pinned 100vh Stage - Ultra-Responsive on Mobile */}
        <div className="journey-stage sticky top-0 h-screen w-full flex items-center justify-center py-2 sm:py-6 px-3 sm:px-8 overflow-hidden">
          
          <div className="journey-grid w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-6 lg:gap-12 items-center">
            
            {/* LEFT SIDE: THE GLASS WORKFLOW MAP CARD */}
            <div className="journey-map lg:col-span-7 flex flex-col justify-center">
              
              <figure className="relative w-full p-2.5 sm:p-6 rounded-2xl sm:rounded-[26px] border border-white/90 bg-gradient-to-br from-white/95 via-[#F6FAFA]/80 to-white/90 backdrop-blur-xl shadow-xl">
                
                {/* Map Header Chrome */}
                <div className="journey-map-heading flex items-center justify-between pb-1.5 sm:pb-3 border-b border-slate-200/60 font-mono text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                  <span className="text-petrol font-bold">{layout.caption}</span>
                  <span data-flow-counter className="text-[#E28B6D] font-bold">
                    01 / {String(stopCount).padStart(2, '0')}
                  </span>
                </div>

                {/* SVG Map Canvas Viewport with Grid - Capped height on mobile to leave room for text card */}
                <div className="relative w-full aspect-[640/400] max-h-[30vh] sm:max-h-[38vh] lg:max-h-none my-1 sm:my-2 overflow-hidden rounded-lg sm:rounded-xl bg-white border border-slate-200/60 shadow-inner">
                  
                  {/* Subtle Grid Backdrop */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-40"
                    style={{
                      backgroundImage: 'linear-gradient(rgba(1,78,98,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(1,78,98,0.12) 1px, transparent 1px)',
                      backgroundSize: '24px 24px',
                    }}
                  />

                  {/* Dynamic Scaling & Panning Canvas (Zooms in on scroll, pans node to node, zooms out at end) */}
                  <div
                    data-flow-canvas
                    className="absolute inset-0 w-full h-full transition-transform duration-75"
                    style={{
                      transform: 'translate(calc((.5 - var(--fx, .5)) * 100%), calc((.5 - var(--fy, .5)) * 100%)) scale(var(--zoom, 1))',
                      transformOrigin: 'calc(var(--fx, .5) * 100%) calc(var(--fy, .5) * 100%)',
                    }}
                  >
                    <svg
                      viewBox={layout.viewBox}
                      role="img" aria-label={layout.caption}
                      className="w-full h-full overflow-visible"
                      fill="none"
                    >
                      <defs>
                        <linearGradient id="flow-wire-grad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#014E62" />
                          <stop offset="50%" stopColor={layout.accentColor} />
                          <stop offset="100%" stopColor="#014E62" />
                        </linearGradient>

                        <filter id="flow-spark-filter" x="-40%" y="-40%" width="180%" height="180%">
                          <feGaussianBlur stdDeviation="5" result="b" />
                          <feMerge>
                            <feMergeNode in="b" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Access Boundary Dividing Line */}
                      <g className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-semibold select-none">
                        <line
                          x1={layout.lane.axis === 'y' ? layout.lane.from : layout.lane.at}
                          y1={layout.lane.axis === 'y' ? layout.lane.at : layout.lane.from}
                          x2={layout.lane.axis === 'y' ? layout.lane.to : layout.lane.at}
                          y2={layout.lane.axis === 'y' ? layout.lane.at : layout.lane.to}
                          stroke="#CBD5E1"
                          strokeWidth="1.5"
                          strokeDasharray="4 6"
                        />
                        <text
                          x={layout.lane.axis === 'y' ? layout.lane.from + 10 : layout.lane.at - 10}
                          y={layout.lane.axis === 'y' ? layout.lane.at - 12 : layout.lane.from + 15}
                          textAnchor={layout.lane.axis === 'x' ? 'end' : 'start'}
                          fill="#014E62"
                        >
                          {layout.lane.near}
                        </text>
                        <text
                          x={layout.lane.axis === 'y' ? layout.lane.from + 10 : layout.lane.at + 10}
                          y={layout.lane.axis === 'y' ? layout.lane.at + 20 : layout.lane.from + 15}
                          textAnchor="start"
                          fill="#64748B"
                        >
                          {layout.lane.far}
                        </text>
                      </g>

                      {/* Wires connecting nodes */}
                      {layout.wires.map((d, index) => (
                        <g key={index} data-wire={index}>
                          {/* Faint base wire track */}
                          <path
                            d={d}
                            stroke="#CBD5E1"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray="4 6"
                          />
                          {/* Animated trace wire */}
                          <path
                            data-wire-trace
                            d={d}
                            pathLength={100}
                            stroke="url(#flow-wire-grad)"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeDasharray={100}
                            strokeDashoffset={100}
                          />
                          {/* Animated traveling laser spark */}
                          <path
                            data-wire-spark
                            d={d}
                            pathLength={100}
                            stroke={layout.accentColor}
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeDasharray="8 1000"
                            strokeDashoffset={7}
                            filter="url(#flow-spark-filter)"
                            opacity={0}
                          />
                        </g>
                      ))}

                      {/* Distinct Workflow Nodes that pop out */}
                      {layout.nodes.map((node, index) => {
                        const stop = stops[index];
                        return (
                          <g
                            key={stop.id}
                            data-map-node={index}
                            transform={`translate(${node.x} ${node.y})`}
                          >
                            {/* Glowing Active Halo (controlled by CSS var --node-focus) */}
                            <rect
                              x="-8"
                              y="-8"
                              width={node.w + 16}
                              height={node.h + 16}
                              rx="16"
                              fill={layout.accentColor}
                              opacity="calc(var(--node-focus, 0) * 0.35)"
                              className="transition-all duration-100"
                            />

                            {/* Raised Card Background */}
                            <rect
                              width={node.w}
                              height={node.h}
                              rx="10"
                              fill="#FFFFFF"
                              stroke="#014E62"
                              strokeWidth="1.5"
                              strokeOpacity="calc(0.3 + var(--node-focus, 0) * 0.7)"
                              className="shadow-sm"
                            />

                            {/* Step Number Badge */}
                            <rect
                              x="12"
                              y="10"
                              width="26"
                              height="17"
                              rx="4"
                              fill="#014E62"
                              opacity="calc(0.8 + var(--node-focus, 0) * 0.2)"
                            />
                            <text
                              x="25"
                              y="22"
                              textAnchor="middle"
                              fontFamily="monospace"
                              fontSize="9.5"
                              fontWeight="bold"
                              fill="#FFFFFF"
                            >
                              {stop.stepNum}
                            </text>

                            {/* Status Indicator Dot */}
                            <circle
                              cx={node.w - 18}
                              cy="18"
                              r="4"
                              fill="#10B981"
                              opacity="calc(0.4 + var(--node-focus, 0) * 0.6)"
                            />

                            {/* Node Title */}
                            <text
                              x="12"
                              y="44"
                              fontFamily="sans-serif"
                              fontSize="11.5"
                              fontWeight="bold"
                              fill="#014E62"
                            >
                              {stop.node}
                            </text>

                            {/* Detail Subtitle */}
                            <text
                              x="12"
                              y="59"
                              fontFamily="monospace"
                              fontSize="8.5"
                              fill="#64748B"
                            >
                              {stop.detail}
                            </text>
                          </g>
                        );
                      })}

                      {/* Boundary Lock Icon */}
                      <g transform={`translate(${layout.lock[0]} ${layout.lock[1]})`}>
                        <circle r="14" fill="#014E62" />
                        <path d="M-3.5 0.5 h7 v6 h-7 z" fill="#FFFFFF" />
                        <path d="M-2.2 0.5 v-2 a2.2 2.2 0 0 1 4.4 0 v2" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
                      </g>
                    </svg>
                  </div>
                </div>

                {/* Map Footer Chrome */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-200/60 font-mono text-xs">
                  <span className="text-slate-600 truncate min-w-0 flex-1">
                    {layout.note}
                  </span>
                  
                  {/* Progress Meter Bar */}
                  <div className="w-16 sm:w-24 h-1.5 shrink-0 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      data-flow-meter
                      className="h-full bg-[#E28B6D] transition-transform duration-75 origin-left"
                      style={{ transform: 'scaleX(var(--meter-progress, 0.2))' }}
                    />
                  </div>
                </div>

              </figure>

            </div>

            {/* RIGHT SIDE: PINNED EXPLANATION PANELS (CROSSFADES WITH SCROLL) */}
            <div className="journey-explanation lg:col-span-5 flex flex-col justify-center min-h-[160px] sm:min-h-[260px] lg:min-h-[440px]">
              
              {/* Project Headline & Label */}
              <div className="space-y-1 sm:space-y-2 pb-2 sm:pb-4">
                <div className="flex items-center gap-1.5 sm:gap-2 font-mono text-[10px] sm:text-xs font-bold text-[#E28B6D]">
                  <span>{project.number}</span>
                  <span className="text-slate-300">•</span>
                  <span>{project.label}</span>
                </div>
                <h1 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-petrol leading-tight">
                  {project.title}
                </h1>
              </div>

              {/* Crossfading Panels Container */}
              <div className="journey-panels relative min-h-[130px] sm:min-h-[190px] mt-1 sm:mt-4">
                
                {/* Intro Panel (Visible at start) */}
                <div
                  data-panel="intro"
                  className="absolute inset-0 transition-all duration-150"
                  style={{
                    opacity: 'var(--panel-focus, 1)',
                    transform: 'translateY(calc((1 - var(--panel-focus, 1)) * 14px))',
                    pointerEvents: 'none',
                  }}
                >
                  <p className="text-slate-700 text-xs sm:text-sm lg:text-base leading-snug sm:leading-relaxed font-sans line-clamp-4 sm:line-clamp-none">
                    {project.lede}
                  </p>
                </div>

                {/* 5 Sequential Step Panels */}
                {stops.map((stop, i) => (
                  <div
                    key={stop.id}
                    data-panel="stop"
                    data-index={i}
                    className="absolute inset-0 transition-all duration-150 space-y-1.5 sm:space-y-3"
                    style={{
                      opacity: 'var(--panel-focus, 0)',
                      transform: 'translateY(calc((1 - var(--panel-focus, 0)) * 14px))',
                      pointerEvents: 'none',
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] sm:text-xs font-bold">
                      <span className="text-[#E28B6D]">0{i + 1} / 0{stopCount} · {stop.node}</span>
                      <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[10px] sm:text-xs">
                        {stop.metric}
                      </span>
                    </div>

                    <h3 className="font-display font-medium text-sm sm:text-xl text-petrol leading-snug">
                      {stop.title}
                    </h3>

                    <p className="text-slate-700 text-xs sm:text-sm leading-snug sm:leading-relaxed font-sans line-clamp-3 sm:line-clamp-none">
                      {stop.body}
                    </p>

                    <div className="pt-1 flex items-center gap-2 text-[10px] sm:text-xs font-mono text-petrol bg-white p-1.5 sm:p-2.5 rounded-lg border border-slate-200 shadow-sm">
                      <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E28B6D] shrink-0" />
                      <span className="truncate">{stop.guard}</span>
                    </div>
                  </div>
                ))}

                {/* Result Panel (Visible at end) */}
                <div
                  data-panel="result"
                  className="absolute inset-0 transition-all duration-150 space-y-3"
                  style={{
                    opacity: 'var(--panel-focus, 0)',
                    transform: 'translateY(calc((1 - var(--panel-focus, 0)) * 14px))',
                    pointerEvents: 'none',
                  }}
                >
                  <div className="font-mono text-xs font-bold text-emerald-700 uppercase">
                    THE PROJECT IN CONTEXT
                  </div>
                  <h3 className="font-display font-serif text-2xl font-normal text-petrol">
                    What it brings together
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-sans">
                    {project.result}
                  </p>
                </div>

              </div>

              {/* Step indicator ticks */}
              <div className="flex items-center gap-2 pt-6 border-t border-slate-200 mt-6">
                <span className="text-xs font-mono text-slate-400 mr-2">FLOW PROGRESS:</span>
                {stops.map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 rounded-full transition-all ${
                      i === activeStepIndex
                        ? 'bg-petrol w-8'
                        : 'bg-slate-300 w-2'
                    }`}
                  />
                ))}
              </div>

            </div>

          </div>

        </div>
      </article>

      {/* 3. WORKING PRODUCTION INTERFACE PREVIEW */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-8">
          
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              {['beanpoint-sales', 'spamshield-nlp'].includes(project.id) ? 'Interface concept' : 'Interface preview'}
            </span>
            <h2 className="font-display font-serif text-3xl sm:text-4xl font-normal text-petrol">
              A closer look at the project
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed font-sans">
              {['beanpoint-sales', 'spamshield-nlp'].includes(project.id) ? 'An illustrative interface showing how the project could be used, with sample data.' : 'A closer look at the project interface. Values shown belong to the preview, not measured business results.'}
            </p>
          </div>

          <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-300">
            <ProjectPreview projectId={project.id} />
          </div>

        </div>
      </section>

      <section className="project-solution">
        <div className="studio-container">
          <span className="editorial-kicker">THE THINKING BEHIND THE BUILD</span>
          <div className="solution-intro"><h2>{SOLUTION_NOTES[project.id].title}</h2><p>{SOLUTION_NOTES[project.id].body}</p></div>
          <ol className="solution-decisions">{SOLUTION_NOTES[project.id].decisions.map(([title, body], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol>
          <p className="solution-takeaway">A similar problem in your business? We start with your workflow, then decide what is worth building.</p>
        </div>
      </section>

      <CallToAction onNavigate={onNavigate} />
    </div>
  );
};
