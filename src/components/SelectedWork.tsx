import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

const WORK = [
  { id: 'pharmacore-pos', name: 'PharmaCore', category: 'RETAIL OPERATIONS', image: 'pharmacore-screen.jpg', description: 'Find a medicine, create an invoice and update stock in the same workflow.' },
  { id: 'acelt-admin', name: 'ACELT Admin', category: 'INTERNAL TOOLS', image: 'aceltadmin-screen.jpg', description: 'Give instructors one place to manage lessons, tests and learning content.' },
  { id: 'valery-residences', name: 'Valery', category: 'CUSTOMER EXPERIENCE', image: 'valery-screen.jpg', description: 'Explore a property, compare floor plans and request a private tour.' },
];

export const SelectedWork: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => (
  <section className="selected-work" aria-labelledby="proof-heading">
    <div className="studio-container">
      <div className="section-eyebrow"><span>02 / A CLOSER LOOK</span></div>
      <div className="work-introduction">
        <Reveal><h2 id="proof-heading">Less abstract.<br /><span>More actual work.</span></h2></Reveal>
        <div><p>From the work behind the counter to the experience in front of your customers. Explore what we’ve built.</p><button className="studio-text-link" onClick={() => onNavigate('/projects')}>All projects <ArrowUpRight size={19} /></button></div>
      </div>
      <div className="selected-work-grid">
        {WORK.map((project, index) => (
          <Reveal key={project.id} className={`work-project work-project-${index}`} delay={index * 70}>
            <a href={`/project/${project.id}`} onClick={event => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
                event.preventDefault();
                onNavigate(`/project/${project.id}`);
              }
            }}>
              <div className="work-preview">
                <div className="preview-topline"><span>0{index + 1} / {project.category}</span><ArrowUpRight size={23} /></div>
                <div className="work-browser"><div className="browser-chrome" aria-hidden="true"><i /><i /><i /><span>{project.name}</span></div><img src={`/assets/projects/${project.image}`} alt={`${project.name} interface preview`} loading="lazy" /></div>
                <span className="project-view-label">Explore project <ArrowUpRight size={15} /></span>
              </div>
              <div className="work-caption"><h3>{project.name}</h3><p>{project.description}</p></div>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
