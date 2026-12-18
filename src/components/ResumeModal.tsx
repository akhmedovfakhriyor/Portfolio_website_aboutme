import { useEffect, useRef, useState } from 'react';
import { Download, X, ArrowUpRight, MapPin } from 'lucide-react';
import { RESUME_DATA as cv } from '../data/portfolioData';

const skills = [
  ['Programming', cv.skills.programming],
  ['Engines & tools', cv.skills.enginesAndTools],
  ['Art & design', cv.skills.artAndDesign],
] as const;

function Points({items}: {items: string[]}) {
  return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function ResumeModal({isOpen, onClose}: {isOpen: boolean; onClose: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [first, last] = cv.name.split(' ');

  useEffect(() => {
    if (!isOpen) return;
    const panel = dialog.current!;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.showModal();
    return () => {
      panel.close();
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  async function download() {
    setBusy(true);
    try {
      const {generateResumePdf} = await import('../utils/generateResumePdf');
      generateResumePdf();
    } catch {
      window.print();
    } finally {
      setBusy(false);
    }
  }

  if (!isOpen) return null;
  return <dialog ref={dialog} className="resume" aria-labelledby="resume-name"
    onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="resume-bar">
      <span className="eyebrow">✦ Résumé</span>
      <button className="primary" id="download-resume-pdf-btn" disabled={busy} onClick={download}>
        <Download size={15}/> {busy ? 'Preparing…' : 'Download PDF'}
      </button>
      <button id="close-resume-modal-btn" aria-label="Close résumé" onClick={onClose}><X size={19}/></button>
    </div>
    <article id="printable-resume-paper" tabIndex={0}>
      <h1 id="resume-name">{first} <em>{last}</em></h1>
      <div className="cv-role">{cv.title}<span><MapPin size={14}/>{cv.location}</span></div>
      <div className="cv-links">
        <a href={'mailto:' + cv.email}>{cv.email}</a>
        {[[cv.telegram,cv.telegramHandle],[cv.github,'GitHub'],[cv.itch,'Itch.io'],[cv.website,'Portfolio']].map(([href,label]) =>
          <a key={href} href={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={13}/></a>)}
      </div>
      <p>{cv.careerObjective}</p>
      <h2>Skills</h2>
      <dl>{skills.map(([label,items]) => <div key={label}><dt>{label}</dt><dd>{items.join(' · ')}</dd></div>)}</dl>
      <h2>Projects</h2>
      {cv.projects.map(project => <section key={project.title}>
        <h3>{project.title}<span>{project.period}</span></h3>
        <div className="cv-links">
          {project.engine && <small>{project.engine}</small>}
          {project.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={13}/></a>)}
        </div>
        <Points items={project.bullets}/>
      </section>)}
      <h2>Game jams</h2>
      <Points items={cv.gameJams}/>
      <h2>Experience</h2>
      {cv.experience.map(job => <section key={job.company}>
        <h3>{job.role}<span>{job.period}</span></h3>
        <p>{job.company}, {job.location}</p>
        <Points items={job.bullets}/>
      </section>)}
      <h2>Education</h2>
      <h3>{cv.education.degree}<span>{cv.education.period}</span></h3>
      <p>{cv.education.institution}</p>
    </article>
  </dialog>;
}
