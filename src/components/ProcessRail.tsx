import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Route, PanelsTopLeft, CheckCheck } from 'lucide-react';
import { clamp01, useReducedMotion } from '../utils/motion';

const STEPS = [
  { word: 'Read', icon: BookOpen, title: 'Start with the real work.', body: 'We listen, look at your tools and follow the steps your customers and team take.', output: 'A clear problem to solve' },
  { word: 'Plan', icon: Route, title: 'Give the first version a purpose.', body: 'We decide what to keep, improve and connect, then agree the scope before building.', output: 'A workflow and build plan' },
  { word: 'Build', icon: PanelsTopLeft, title: 'Make something you can try.', body: 'We design and build in working versions. Your feedback shapes the next step.', output: 'A working version to review' },
  { word: 'Check', icon: CheckCheck, title: 'Put it through the real tasks.', body: 'We test the agreed journeys, prepare the handover and walk your team through the system.', output: 'A checked build and handover' },
];
export const ProcessRail: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [track, setTrack] = useState({ width: 1000, height: 1080, segments: [] as { d: string; start: number; end: number }[] });
  const [position, setPosition] = useState(-1);
  const reduced = useReducedMotion();
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let frame = 0;
    const readScroll = () => {
      frame = 0;
      setPosition(window.innerHeight * .65 - stage.getBoundingClientRect().top);
    };
    const measure = () => {
      const bounds = stage.getBoundingClientRect();
      const points = Array.from(stage.querySelectorAll<HTMLElement>('.ribbon-emblem')).map(icon => {
        const box = icon.getBoundingClientRect();
        return { x: box.left + box.width / 2 - bounds.left, y: box.top + box.height / 2 - bounds.top };
      });
      const segments = points.map((point, index) => {
        const previous = index ? points[index - 1] : { x: point.x, y: 0 };
        const middle = (previous.y + point.y) / 2;
        const edge = index % 2 ? 12 : bounds.width - 12;
        const bend = Math.min(70, (point.y - previous.y) / 3);
        const loopX = index % 2 ? bounds.width * .36 : bounds.width * .64;
        return { start: previous.y, end: point.y, d: index === 0 ? `M ${previous.x} 0 C ${edge} 0, ${edge} ${point.y - bend}, ${point.x} ${point.y}` : `M ${previous.x} ${previous.y} C ${previous.x} ${previous.y + bend}, ${edge} ${middle - bend}, ${edge} ${middle} C ${edge} ${middle + bend * .9}, ${loopX} ${middle + bend * .9}, ${loopX} ${middle} C ${loopX} ${middle - bend}, ${point.x} ${point.y - bend}, ${point.x} ${point.y}` };
      });
      setTrack({ width: bounds.width, height: bounds.height, segments });
      readScroll();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(readScroll); };
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    stage.querySelectorAll('.ribbon-step-label').forEach(label => observer.observe(label));
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', measure); };
  }, []);
  return <section id="process" ref={ref} className="process-ribbon scroll-mt-24" aria-labelledby="process-heading">
    <div className="studio-container">
      <div className="ribbon-heading"><span className="editorial-kicker">03 / HOW WE WORK</span><div><h2 id="process-heading">Good builds<br />start here.</h2><p>Understand it. Then build it.</p></div></div>
      <div className="ribbon-stage" ref={stageRef}>
        <svg className="ribbon-wire" viewBox={`0 0 ${track.width} ${track.height}`} aria-hidden="true">{track.segments.map((segment, index) => <g key={index}><path d={segment.d} fill="none" stroke="#014e6214" strokeWidth="7" /><path d={segment.d} fill="none" stroke="#014e62" strokeWidth="7" pathLength="1" strokeDasharray="1" strokeDashoffset={reduced ? 0 : 1 - clamp01((position - segment.start) / (segment.end - segment.start))} /></g>)}</svg>
        <ol className="ribbon-steps">{STEPS.map((step, index) => { const Icon = step.icon; const reached = reduced || (track.segments[index] && position >= track.segments[index].end); return <li className={`ribbon-step ribbon-step-${index}`} data-reached={!!reached} key={step.word}>
          <div className="ribbon-step-label"><span className="ribbon-number">0{index + 1}</span><h3>{step.word}</h3><span className="ribbon-emblem"><Icon strokeWidth={1.35} aria-hidden="true" /></span></div>
          <div className="ribbon-note" aria-hidden={!reached}><h4>{step.title}</h4><p>{step.body}</p><span>{step.output}</span></div>
        </li>; })}</ol>
      </div>
    </div>
  </section>;
};
