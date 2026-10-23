import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from '../utils/motion';
import './about.css';
import { AboutScrollLine } from '../components/AboutScrollLine';

interface AboutPageProps { onNavigate: (page: string) => void; }
// Replace these four placeholders with your team's details and local image URLs.
// Example photo URL: '/assets/team/name.jpg'. Portraits are cropped to 4:5.
const TEAM: { name: string; role: string; photo: string | null }[] = [
  { name: 'Name to come', role: 'Role to come', photo: null },
  { name: 'Name to come', role: 'Role to come', photo: null },
  { name: 'Name to come', role: 'Role to come', photo: null },
  { name: 'Name to come', role: 'Role to come', photo: null },
];
function HeadingWords({text}: {text:string}) {
  return <span className="abt-words" aria-label={text}>{text.split(' ').map((word,index)=><span className="abt-word" aria-hidden="true" key={`${word}-${index}`}><span style={{'--delay':`${index*45}ms`} as React.CSSProperties}>{word}</span></span>)}</span>;
}
export const AboutPage: React.FC<AboutPageProps> = ({onNavigate}) => {
  const root=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();
  useEffect(()=>{
    const page=root.current;if(!page)return;
    const scenes=[...page.querySelectorAll<HTMLElement>('[data-abt-scene]')];
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.setAttribute('data-entered','true');observer.unobserve(entry.target);}}),{threshold:.08});
    scenes.forEach(scene=>{if(reduced)scene.setAttribute('data-entered','true');else observer.observe(scene);});
    return()=>observer.disconnect();
  },[reduced]);
  const navigate=(event:React.MouseEvent<HTMLAnchorElement>,path:string)=>{if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();onNavigate(path);}};
  return <div className="abt-page" ref={root}>
    <section className="abt-intro abt-container" data-abt-scene>
      <span className="editorial-kicker">ABOUT TREO STUDIOS</span>
      <h1><HeadingWords text="A head for business."/><HeadingWords text="A hand in the build."/></h1>
      <div className="abt-intro-bottom"><a href="/projects" onClick={e=>navigate(e,'/projects')}>See our work <ArrowUpRight aria-hidden="true"/></a></div>
    </section>
    <AboutScrollLine/>
    <section className="abt-people abt-container" data-abt-scene aria-labelledby="team-title">
      <span className="editorial-kicker">THE TEAM</span>
      <h2 id="team-title"><HeadingWords text="Meet the people behind it."/></h2>
      <div className="abt-portraits">{TEAM.map((member,index)=><figure className="abt-person" key={index} style={{'--delay':`${index*100}ms`} as React.CSSProperties}><div className="abt-photo">{member.photo?<img src={member.photo} alt={member.name} loading="lazy"/>:<span className="abt-photo-placeholder">PHOTO / 0{index+1}</span>}</div><figcaption><h3>{member.name}</h3><p>{member.role}</p></figcaption></figure>)}</div>
    </section>
    <section className="abt-offer" data-abt-scene><div className="abt-container"><span className="editorial-kicker">WHAT WE DO</span><h2><HeadingWords text="Plan it. Design it. Build it."/></h2><div className="abt-offer-bottom"><ul aria-label="Our services"><li>Business & product planning</li><li>Websites, apps & business systems</li><li>AI automation & integrations</li></ul><a href="/contact" onClick={e=>navigate(e,'/contact')}>Tell us what you have in mind <ArrowUpRight aria-hidden="true"/></a></div></div></section>
  </div>;
};
