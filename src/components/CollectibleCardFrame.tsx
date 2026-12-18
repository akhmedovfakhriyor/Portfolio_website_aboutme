import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Diamond } from 'lucide-react';
import type { Artwork, GameProject } from '../types';
import { useCollected } from './Collection';

type CardProps = {
  work: GameProject | Artwork;
  number: number;
  open: boolean;
  onOpen: () => void;
};

export function CollectibleCardFrame({work, number, open, onOpen}: CardProps) {
  const game = 'thumbnail' in work;
  const kind = game ? 'game' : 'art';
  const collected = useCollected(work.id);
  const [preview, setPreview] = useState(false);
  const [turning, setTurning] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const serial = String(number).padStart(2, '0');
  const rarity = work.rarity || 'silver';

  function inspect() {
    if (turning || open) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return onOpen();
    setTurning(true);
    timer.current = window.setTimeout(() => {
      onOpen();
      setTurning(false);
    }, 330);
  }

  return <button
    id={'collectible-card-' + kind + '-' + work.id}
    className={'specimen ' + kind + (open || turning ? ' turned' : '')}
    aria-label={work.title + (collected ? ', collected' : '')}
    onClick={inspect}
    onMouseEnter={() => setPreview(!matchMedia('(prefers-reduced-motion: reduce)').matches)}
    onMouseMove={e => {
      if (!preview) return;
      const card = e.currentTarget;
      const bounds = card.getBoundingClientRect();
      const x = (e.clientX - bounds.left) / bounds.width;
      const y = (e.clientY - bounds.top) / bounds.height;
      card.style.setProperty('--tilt-x', (y - .5) * -9 + 'deg');
      card.style.setProperty('--tilt-y', (x - .5) * 9 + 'deg');
      card.style.setProperty('--glint', x * 130 - 15 + '%');
    }}
    onMouseLeave={() => setPreview(false)}
  >
    <span className="card-rotor">
      <span className="card-front">
        <img loading="lazy" src={game ? work.thumbnail : work.imageUrl} alt=""/>
        {game && preview && !open && (work.previewVideo
          ? <video src={work.previewVideo} muted autoPlay loop playsInline aria-hidden="true"/>
          : <img src={work.previewGif} alt=""/>)}
        <span className="card-ribbon">
          <span>№ {serial}</span>
          {collected && <CheckCircle2 size={15} aria-label="Collected"/>}
          <span className={'rarity ' + rarity}><Diamond size={12} fill="currentColor"/> {rarity}</span>
        </span>
        <span className="card-copy">
          <span className="card-meta">{game ? work.engine : work.category} · {work.year}
            {!game && work.gallery && work.gallery.length > 1 && ' · ×' + work.gallery.length}
          </span>
          <strong>{work.title}</strong>
          <span className="card-summary">{game ? work.tagline : work.description}</span>
          <ArrowUpRight size={19}/>
        </span>
      </span>
      <span className="card-back" aria-hidden="true"><span>✦</span>FA<small>{kind} · № {serial}</small></span>
    </span>
  </button>;
}
