import { useEffect, useState } from 'react';

const stillFrames = new Map([
  '/assets/media/Art Gallery/Digital Art/Voda_GIF.webp',
  '/assets/media/game-3-umbra/UmbraRun_GIF.webp',
  '/assets/media/game-2-camera/sandscappers_preview.webp',
].map(src => [src, src.replace('.webp', '.still.webp')]));

export function stillFrame(src: string) {
  return stillFrames.get(src) ?? src;
}

// Keep the cover underneath the preview. A quick pass over a card should
// neither load a clip nor replace the artwork.
export function MediaPreview({src, video, active}: {src: string; video?: boolean; active: boolean}) {
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (active === mounted) return;
    const timer = window.setTimeout(() => {
      setMounted(active);
      setReady(false);
    }, active ? 240 : 400);
    return () => window.clearTimeout(timer);
  }, [active, mounted]);

  // Keep the fading layer in the DOM even when the media is cached.
  const className = active && ready ? 'preview playing' : 'preview';
  return <span className={className} aria-hidden="true">
    {mounted && (video
    ? <video src={src} muted autoPlay loop playsInline aria-hidden="true"
        onPlaying={() => setReady(true)} onError={() => setReady(false)}/>
    : <img src={src} alt="" onLoad={() => setReady(true)}/>)}
  </span>;
}

export function MediaThumbnail({src}: {src: string}) {
  const [hover, setHover] = useState(false);
  const still = stillFrame(src);
  if (still === src) return <img src={src} alt=""/>;
  return <span className="animated-thumb"
    onPointerEnter={e => setHover(e.pointerType !== 'touch' && !matchMedia('(prefers-reduced-motion: reduce)').matches)}
    onPointerLeave={() => setHover(false)}>
    <img src={still} alt=""/>
    <MediaPreview src={src} active={hover}/>
  </span>;
}
