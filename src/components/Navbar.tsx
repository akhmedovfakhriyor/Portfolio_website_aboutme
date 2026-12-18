import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SectionId } from '../types';

const links: [SectionId, string][] = [
  ['hero','Overview'], ['gamedev','Games'], ['art','Art gallery'],
  ['engineering','Code'], ['sports','Life'], ['contact','Contact']
];

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onOpenResume: () => void;
}

export function Navbar({activeSection, onNavigate, onOpenResume}: NavbarProps) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const compact = window.matchMedia('(max-width:800px)');
    const close = () => setOpen(false);
    compact.addEventListener('change', close);
    return () => compact.removeEventListener('change', close);
  }, []);

  function go(id: SectionId) {
    setOpen(false);
    onNavigate(id);
  }
  return <header id="main-navbar" onKeyDown={e => { if(e.key === 'Escape') setOpen(false) }}>
    <div className="wrap nav-inner">
      <button className="signature" onClick={() => go('hero')} aria-label="Fakhriyor Akhmedov home">
        <svg width="39" height="34" viewBox="0 0 46 38" fill="currentColor" aria-hidden="true">
          <path d="M0 35 11 3h20l-4 6H16l-2 6h9l-4 6h-7L7 35zm12 0L33 3h5l7 32h-7l-1-6H26l4-6h6l-2-10-14 22z"/>
        </svg>
      </button>
      <nav id="sections" className={open ? 'expanded' : ''}>
        {links.map(([id,label]) => <button key={id} aria-current={activeSection === id ? 'location' : undefined} onClick={() => go(id)}>{label}</button>)}
      </nav>
      <button className="resume-link" onClick={() => {setOpen(false);onOpenResume()}}>Résumé <ArrowUpRight size={16}/></button>
      <button className="menu-btn" aria-label="Toggle navigation" aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
