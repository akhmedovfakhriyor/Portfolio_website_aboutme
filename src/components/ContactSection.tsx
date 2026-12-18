import { Discipline3DSlider } from './Discipline3DSlider';
import { SectionId } from '../types';
import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const channels = [
  { id:'email', label:'Email', value:PERSONAL_INFO.email, href:'mailto:' + PERSONAL_INFO.email },
  { id:'telegram', label:'Telegram', value:PERSONAL_INFO.telegramHandle, href:PERSONAL_INFO.telegram }
];

export function ContactSection({onNavigate, onOpenResume}: {onNavigate: (id: SectionId) => void; onOpenResume: () => void}) {
  const [copied, setCopied] = useState('');
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(current => current === value ? '' : current), 2000);
    } catch {
      window.prompt('Copy this contact', value);
    }
  }

  return <section id="contact">
    <div className="wrap split">
      <div>
        <div className="eyebrow">✦ &nbsp; Contact</div>
        <h2 className="my-5">Get in <em>touch</em></h2>
        <p className="theme-text-secondary max-w-md leading-7">
          I’m open to junior game development roles, remote contracts and full-time opportunities worldwide.
          Feel free to reach out about systems engineering, game development or 3D art direction.
        </p>
        <p className="mt-6 text-sm theme-text-muted">{PERSONAL_INFO.location}</p>
        {channels.map(({id,label,value,href}) => <div className="channel" key={id}>
          <a href={href}><small>{label}</small>{value} <ArrowUpRight size={16}/></a>
          <button id={'copy-'+id+'-btn'} onClick={() => copy(value)} aria-label={'Copy '+label}>
            {copied === value ? <Check/> : <Copy/>}
          </button>
        </div>)}
        <button className="channel w-full text-left" id="contact-open-resume-btn" onClick={onOpenResume}>
          <span><small>C# / Unity · Project architecture, Unity & Rust</small>View & download résumé</span>
          <ArrowUpRight/>
        </button>
      </div>
      <Discipline3DSlider onNavigate={onNavigate}/>
    </div>
  </section>
}
