import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../utils/motion';

// Geometry of the story ribbon in the user's supplied visual reference:
// https://two26.studio/about  -  its two-story scroll illustration.
const STORY_RIBBON = 'M723.846 50.0081C650.835 174.483 836.793 262.47 825.385 406.936C799.653 732.805 98.5142 598.392 111.169 948.003C123.495 1288.51 1122.55 1135.95 1155.5 1698.51C1177.93 2081.41 570.052 2505.13 400.796 2311.05C308.932 2205.72 378.305 2027.34 533.817 2045.1C673.838 2061.1 699.146 2203.11 688.426 2277.8C657.968 2490.01 565.5 2804.01 688.426 3098.51';
export function AboutScrollLine() {
  const section=useRef<HTMLElement>(null);
  const path=useRef<SVGPathElement>(null);
  const reduced=useReducedMotion();
  useEffect(()=>{
    const element=section.current,stroke=path.current;if(!element||!stroke)return;
    const length=stroke.getTotalLength();let frame=0;
    stroke.style.strokeDasharray=String(length);
    const draw=()=>{frame=0;const rect=element.getBoundingClientRect();const progress=reduced?1:Math.max(0,Math.min(1,(window.innerHeight*.72-rect.top)/(rect.height-window.innerHeight*.12)));stroke.style.strokeDashoffset=String(length*(1-progress));};
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw);};
    const observer=new ResizeObserver(schedule);observer.observe(element);
    draw();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
    return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);};
  },[reduced]);
  return <section className="abt-ribbon-story" ref={section} aria-label="The thinking behind Treo">
    <svg className="abt-story-ribbon" viewBox="0 0 1440 3200" preserveAspectRatio="none" aria-hidden="true"><path ref={path} d={STORY_RIBBON}/></svg>
    <article className="abt-story-panel abt-story-panel-first" data-abt-scene>
      <span className="editorial-kicker">THE BUSINESS COMES FIRST</span>
      <h2>Built around<br/>your business.</h2>
      <p>We’re Treo Studios, a software and AI studio for growing businesses. We start with your customers, your team and the work between them. Then we plan, design and build what needs to work better.</p>
    </article>
    <article className="abt-story-panel abt-story-panel-second" data-abt-scene>
      <span className="editorial-kicker">FROM THINKING TO MAKING</span>
      <h2>Good thinking.<br/>Working software.</h2>
      <p>A website, an internal system or AI that takes on the repeat work. We bring the planning and the build together, with working versions and clear conversations along the way.</p>
    </article>
  </section>;
}
