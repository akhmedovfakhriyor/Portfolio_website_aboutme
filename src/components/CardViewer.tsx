import { MediaThumbnail } from './MediaPreview';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Play, X } from 'lucide-react';
import { Artwork, GameProject } from '../types';
import { useCollectOnOpen } from './Collection';
import { CardRibbon } from './CollectibleCardFrame';

interface ViewerProps {
  work: Artwork | GameProject;
  media: string[];
  onClose: () => void;
  onAdjacent?: (direction: number) => void;
  children: ReactNode;
}

export function CardViewer({work, media, onClose, onAdjacent, children}: ViewerProps) {
  useCollectOnOpen(work.id);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const game = 'thumbnail' in work;
  const src = media[index] ?? media[0];
  const video = game && src === work.previewVideo;
  const poster = game ? work.thumbnail : work.imageUrl;

  useEffect(() => {
    const panel = dialog.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.showModal();
    return () => {
      panel.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    setIndex(0);
    dialog.current?.querySelector('.viewer-copy')?.scrollTo(0,0);
  }, [work.id]);

  function move(step: number) {
    const next = index + step;
    if (onAdjacent && (next < 0 || next >= media.length)) {
      onAdjacent(step);
      return;
    }
    setIndex((next + media.length) % media.length);
  }
  function dismiss() {
    if (expanded) setExpanded(false);
    else onClose();
  }

  return createPortal(
    <dialog ref={dialog} aria-label={work.title}
      id={game ? 'game-detail-modal-container' : 'artwork-lightbox-modal'}
      className={'card-view' + (expanded ? ' enlarged' : '')} data-tier={work.rarity ?? 'silver'}
      onCancel={event => {event.preventDefault(); dismiss();}}
      onClick={event => {if (event.target === dialog.current) dismiss();}}
      onKeyDown={event => {
        if (event.target instanceof HTMLVideoElement) return;
        if (event.key === 'ArrowRight') move(1);
        if (event.key === 'ArrowLeft') move(-1);
      }}>
      <div className="viewer-layout">
        <div className="viewer-top">
          <CardRibbon work={work}/>
          <button className="round-control" onClick={() => setExpanded(!expanded)}
            aria-label={expanded ? 'Restore details' : 'Enlarge media'}>
            {expanded ? <Minimize2/> : <Maximize2/>}
          </button>
          <button className="round-control" aria-label="Close" onClick={onClose}
            id={game ? 'close-game-modal-btn' : 'close-lightbox-btn'}><X/></button>
        </div>
        <div className="viewer-media">
          <div className="viewer-stage">
            {video ? <video key={src} src={src} poster={poster} controls muted playsInline loop
              autoPlay={!matchMedia('(prefers-reduced-motion: reduce)').matches}/>
              : <button aria-label="Toggle image size" onClick={() => setExpanded(!expanded)}>
                  <img src={src} alt={work.title}/>
                </button>}
          </div>
          {(media.length > 1 || onAdjacent) && <div className="viewer-nav">
            <button id="lightbox-prev-btn" className="round-control" aria-label="Previous" onClick={() => move(-1)}><ChevronLeft/></button>
            <div className="viewer-strip">
              {media.length > 1 ? media.map((url, i) =>
                <button key={url} aria-label={'View media ' + (i+1)} aria-pressed={i === index}
                  ref={node => {
                    if (node && i === index) {
                      const strip = node.parentElement!;
                      strip.scrollLeft = node.offsetLeft - (strip.clientWidth - node.offsetWidth) / 2;
                    }
                  }}
                  onClick={() => setIndex(i)}>
                  {game && url === work.previewVideo ? <Play size={15}/> : <MediaThumbnail src={url}/>}
                </button>
              ) : <span>Browse collection</span>}
            </div>
            <button id="lightbox-next-btn" className="round-control" aria-label="Next" onClick={() => move(1)}><ChevronRight/></button>
          </div>}
        </div>
        <div className="viewer-copy" hidden={expanded} tabIndex={0}>
          <div className="card-meta">{game ? work.engine : work.category} · {work.year}</div>
          <h2>{work.title}</h2>
          {children}
        </div>
      </div>
    </dialog>, document.body
  );
}
