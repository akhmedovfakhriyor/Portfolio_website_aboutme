import { useLayoutEffect, useRef, useState } from 'react';
import { Columns3, Rows } from 'lucide-react';
import { ARTWORKS } from '../data/portfolioData';
import { Artwork } from '../types';
import { CollectionCount } from './Collection';
import { ArtworkLightbox } from './ArtworkLightbox';
import { CollectibleCardFrame } from './CollectibleCardFrame';

const categories = ['All', 'Digital Art', 'Traditional Art', '3D Models'];
function dateOrder(art: Artwork) {
  const month = 'jan feb mar apr may jun jul aug sep oct nov dec'.indexOf(art.year.slice(0,3).toLowerCase());
  return Math.max(...(art.year.match(/\d{4}/g) || ['2025']).map(Number)) * 100 + month;
}
const ordered = [...ARTWORKS].sort((a,b) => dateOrder(b) - dateOrder(a));

export function ArtSection() {
  const [selected, setSelected] = useState<Artwork | null>(null);
  const [category, setCategory] = useState('All');
  const [list, setList] = useState(false);
  const shelf = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (list || !shelf.current) return;
    const grid = shelf.current;
    // Span one-pixel rows so the next work fills the shortest column.
    // Use layout sizes, unaffected by the section scale and card tilt.
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.specimen'));
    function arrange() {
      const gap = parseFloat(getComputedStyle(grid).columnGap);
      const spans = cards.map(card => Math.ceil(card.offsetHeight + gap));
      cards.forEach((card, i) => {
        card.style.gridRowEnd = 'span ' + spans[i];
      });
    }
    arrange();
    window.addEventListener('resize', arrange);
    // Defer resize writes so the section observer can measure the new height.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(arrange);
    });
    cards.forEach(card => observer.observe(card));
    return () => {
      window.removeEventListener('resize', arrange);
      observer.disconnect();
      cancelAnimationFrame(frame);
      cards.forEach(card => card.style.removeProperty('grid-row-end'));
    };
  }, [list, category]);

  const works = ordered.filter(art => category === 'All' || category === art.category);
  return <section id="art">
    <div className="wrap">
      <div className="section-head">
        <div>
          <CollectionCount works={ARTWORKS}/>
          <h2>Art <em>gallery</em></h2>
        </div>
        <div className="filters art-filters">
          {categories.map(name => <button key={name}
            id={'art-tab-' + name.toLowerCase().replace(/ /g,'-')}
            aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>)}
        </div>
        <div className="filters art-views">
          <button id="gallery-view-grid-btn" aria-label="Masonry view" aria-pressed={!list}
            onClick={() => setList(false)}><Columns3 size={16}/></button>
          <button id="gallery-view-list-btn" aria-label="List view" aria-pressed={list}
            onClick={() => setList(true)}><Rows size={16}/></button>
        </div>
      </div>
      <div ref={shelf} className={list ? 'art-shelf list' : 'art-shelf masonry'}>
        {works.map(art => <CollectibleCardFrame key={art.id} work={art}
          open={art === selected} onOpen={() => setSelected(art)}/>)}
      </div>
    </div>
    <ArtworkLightbox artwork={selected} artworks={works} onClose={() => setSelected(null)} onSelect={setSelected}/>
  </section>;
}
