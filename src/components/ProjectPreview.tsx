import React from 'react';
import { Coffee, ShieldCheck, BarChart3, Inbox, ArrowUpRight } from 'lucide-react';
import './project-previews.css';

const IMAGES: Record<string, [string, string]> = {
  'valery-residences': ['valery-screen.webp', 'Valery property website'],
  'acelt-app': ['acelt-screen.webp', 'ACELT learning app'],
  'acelt-admin': ['aceltadmin-screen.webp', 'ACELT content management interface'],
  'pharmacore-pos': ['pharmacore-screen.webp', 'PharmaCore sales and inventory interface'],
};
export const ProjectPreview: React.FC<{ projectId: string; mini?: boolean }> = ({ projectId, mini = false }) => {
  const image = IMAGES[projectId];
  if (image) return <div className={`project-image-preview ${projectId === 'acelt-app' ? 'project-image-phone' : ''} ${mini ? 'is-mini' : ''}`}><img src={`/assets/projects/${image[0]}`} alt={image[1]} loading="lazy" /></div>;
  const bean = projectId === 'beanpoint-sales';
  return <div className={`analysis-preview ${bean ? 'bean-preview' : 'spam-preview'} ${mini ? 'is-mini' : ''}`} role="img" aria-label={`${bean ? 'BeanPoint café sales dashboard' : 'SpamShield message classification dashboard'}, illustrative interface with sample data`}>
    <div className="analysis-app">
      <aside className="analysis-sidebar">
        {bean ? <Coffee /> : <ShieldCheck />}
        <span className="sidebar-active">{bean ? <BarChart3 /> : <Inbox />}</span>
        <span className="sidebar-dot" /><span className="sidebar-dot" />
        <span className="sidebar-avatar">{bean ? 'B' : 'S'}</span>
      </aside>
      <div className="analysis-workspace">
        <header className="analysis-topbar"><strong>{bean ? 'beanpoint' : 'SpamShield'}<span>.</span></strong><span className="sample-label">Sample data</span></header>
        <div className="analysis-heading"><div><span className="analysis-eyebrow">{bean ? 'THE DAILY PICTURE' : 'YOUR MESSAGE WORKSPACE'}</span><h3>{bean ? 'Every cup counts.' : 'A clearer inbox.'}</h3></div><span className="analysis-period">{bean ? 'Weekly overview' : 'Classification review'}</span></div>
        <div className="analysis-stats">
          {(bean ? [['Orders', '248'], ['Cups sold', '312'], ['Busiest hour', '09:00']] : [['Messages', '24'], ['Likely legitimate', '18'], ['Needs review', '6']]).map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
        </div>
        {bean ? <div className="bean-panels">
          <section className="analysis-panel"><div className="panel-title"><h4>When the café gets busy</h4><ArrowUpRight size={16} /></div><span className="panel-caption">Orders by hour</span><div className="bean-bars">{[24, 45, 96, 74, 51, 63, 83, 58, 38, 29].map((height, index) => <div key={index}><i style={{ height: `${height}%` }} className={index === 2 ? 'peak' : ''} /><span>{String(index + 7).padStart(2, '0')}</span></div>)}</div></section>
          <section className="analysis-panel"><div className="panel-title"><h4>On the menu</h4><Coffee size={16} /></div><span className="panel-caption">Cups sold this week</span>{[['Latte', 112], ['Flat white', 86], ['Americano', 68], ['Mocha', 46]].map(([name, count]) => <div className="menu-item" key={name}><div><span>{name}</span><strong>{count}</strong></div><i style={{ width: `${Number(count) / 112 * 100}%` }} /></div>)}</section>
        </div> : <div className="spam-panels">
          <section className="analysis-panel"><div className="panel-title"><h4>Message review</h4><span className="panel-caption">Preview inbox</span></div>{[['Meeting notes for Thursday', 'The updated agenda is attached.', 'Likely legitimate'], ['Claim your exclusive reward', 'Act now to receive your prize.', 'Suspected spam'], ['A quick question about your order', 'Please confirm the delivery details.', 'Needs review']].map(([subject, snippet, status], index) => <div className="message-row" key={subject}><span className={`message-avatar tone-${index}`}>{['JD', '!', 'AM'][index]}</span><div><strong>{subject}</strong><p>{snippet}</p></div><span className={`message-status tone-${index}`}>{status}</span></div>)}</section>
          <section className="analysis-panel review-panel"><ShieldCheck size={25} /><h4>Flagged for a closer look.</h4><p>See the message, review its classification and decide what belongs in your inbox.</p><div className="review-tags"><span>Message text</span><span>Classification</span><span>Human review</span></div></section>
        </div>}
        <footer className="analysis-footnote">Interface concept · Illustrative data</footer>
      </div>
    </div>
  </div>;
};
