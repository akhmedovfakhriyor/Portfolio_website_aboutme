import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Crown, Gem, MoonStar, Orbit, Pyramid } from 'lucide-react';
import type { Artwork, GameProject } from '../types';
import { useCollected } from './Collection';

const emblems = { silver: Orbit, gold: Crown, diamond: Gem, epic: MoonStar, prismatic: Pyramid };

type CardProps = {
  featured?: string;
  onSelect?: () => void;
  work: GameProject | Artwork;
  number: number;
  open: boolean;
  onOpen: () => void;
};

export function CollectibleCardFrame({work, number, open, onOpen, featured, onSelect}: CardProps) {
  const game = 'thumbnail' in work;
  const kind = game ? 'game' : 'art';
  const collected = useCollected(work.id);
  const [preview, setPreview] = useState(false);
  const [turning, setTurning] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const serial = String(number).padStart(2, '0');
  const rarity = work.rarity || 'silver';

  const Emblem = emblems[rarity];

  function trackLight(e: React.PointerEvent<HTMLButtonElement>) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (e.clientX - bounds.left) / bounds.width;
    const y = (e.clientY - bounds.top) / bounds.height;
    card.style.setProperty('--tilt-x', (y - .5) * -9 + 'deg');
    card.style.setProperty('--tilt-y', (x - .5) * 9 + 'deg');
    card.style.setProperty('--light-x', x * 100 + '%');
    card.style.setProperty('--light-y', y * 100 + '%');
    card.style.setProperty('--spin', (x - y) * 85 + 'deg');
  }

  function inspect() {
    if (turning || open) return;
    if (onSelect) return onSelect();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return onOpen();
    setTurning(true);
    timer.current = window.setTimeout(() => {
      onOpen();
      setTurning(false);
    }, 330);
  }

  return <button
    id={(featured ? 'featured-' : 'collectible-card-') + kind + '-' + work.id}
    data-tier={rarity}
    className={'specimen ' + (featured ? 'featured' : kind) + (open || turning ? ' turned' : '')}
    aria-label={(onSelect ? 'Show ' : 'Open ') + work.title + ', ' + rarity + (collected ? ', collected' : '')}
    onClick={inspect}
    onPointerEnter={e => setPreview(e.pointerType !== 'touch' && !matchMedia('(prefers-reduced-motion: reduce)').matches)}
    onPointerMove={trackLight}
    onPointerDown={trackLight}
    onPointerLeave={() => setPreview(false)}
  >
    <span className="card-rotor">
      <span className="card-front">
        <img loading={featured ? 'eager' : 'lazy'} src={game ? work.thumbnail : work.imageUrl} alt=""/>
        {game && preview && !open && !onSelect && (work.previewVideo
          ? <video src={work.previewVideo} muted autoPlay loop playsInline aria-hidden="true"/>
          : <img src={work.previewGif} alt=""/>)}
        <span className="foil" aria-hidden="true"/>
        <span className="card-ribbon">
          <span>№ {serial}</span>
          {collected && <CheckCircle2 size={15} aria-label="Collected"/>}
          <span className="rarity"><Emblem size={14}/> {rarity}</span>
        </span>
        <span className="card-copy">
          <span className="card-meta">{game ? work.engine : work.category}{!featured && ' · ' + work.year}
            {!game && work.gallery && work.gallery.length > 1 && ' · ×' + work.gallery.length}
          </span>
          <strong>{featured || work.title}</strong>
          <span className="card-summary">{game ? work.tagline : work.description}</span>
          <ArrowUpRight size={19}/>
        </span>
      </span>
      <span className="card-back" aria-hidden="true"><Emblem size={28}/>FA<small>{kind} · № {serial}</small></span>
    </span>
  </button>;
}
