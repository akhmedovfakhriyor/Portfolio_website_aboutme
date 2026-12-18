import { useState } from 'react';
import { LayoutGrid, Rows } from 'lucide-react';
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
  const works = ordered.filter(art => category === 'All' || category === art.category);
  return <section id="art">
    <div className="wrap">
      <div className="section-head">
        <div>
          <CollectionCount works={ARTWORKS}/>
          <h2>Art <em>gallery</em></h2>
        </div>
        <div className="filters">
          {categories.map(name => <button key={name}
            id={'art-tab-' + name.toLowerCase().replace(/ /g,'-')}
            aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>)}
          <button id="gallery-view-grid-btn" aria-label="Grid view" aria-pressed={!list}
            onClick={() => setList(false)}><LayoutGrid size={16}/></button>
          <button id="gallery-view-list-btn" aria-label="List view" aria-pressed={list}
            onClick={() => setList(true)}><Rows size={16}/></button>
        </div>
      </div>
      <div className={list ? 'art-shelf list' : 'art-shelf'}>
        {works.map(art => <CollectibleCardFrame key={art.id} work={art}
          number={ARTWORKS.indexOf(art)+1} open={art === selected} onOpen={() => setSelected(art)}/>)}
      </div>
    </div>
    <ArtworkLightbox artwork={selected} artworks={works} onClose={() => setSelected(null)} onSelect={setSelected}/>
  </section>;
}
