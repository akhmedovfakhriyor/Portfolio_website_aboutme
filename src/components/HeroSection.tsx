import { CollectibleCardFrame } from './CollectibleCardFrame';
import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Github, Linkedin, Send } from 'lucide-react';
import { ARTWORKS, GAME_PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import { Artwork, GameProject, SectionId } from '../types';
import { GameModal } from './GameModal';
import { ArtworkLightbox } from './ArtworkLightbox';

const picks = [
  { work: ARTWORKS.find(a => a.id === 'art-generated-4')!, name: 'Despair' },
  { work: GAME_PROJECTS.find(g => g.id === 'umbra-arm')!, name: 'Umbra' },
  { work: GAME_PROJECTS.find(g => g.id === 'pixel-perfect-weather')!, name: 'Pixel Perfect Camera' }
];

function FeaturedDeck() {
  const [current, setCurrent] = useState(0);
  const [game, setGame] = useState<GameProject | null>(null);
  const [art, setArt] = useState<Artwork | null>(null);
  const turn = (step: number) => setCurrent(i => (i + step + picks.length) % picks.length);
  return <>
    <div className="showcase" role="region" aria-label="Featured work">
      <div className="fan">
        {picks.map(({work,name}, i) => {
          const position = (i - current + picks.length) % picks.length;
          const isGame = 'thumbnail' in work;
          const number = (isGame ? GAME_PROJECTS.indexOf(work) : ARTWORKS.indexOf(work)) + 1;
          return <div className={'folio-card position-' + position} key={work.id}>
            <CollectibleCardFrame
              work={work} number={number} featured={name}
              open={game === work || art === work}
              onSelect={position ? () => setCurrent(i) : undefined}
              onOpen={() => isGame ? setGame(work) : setArt(work)}
            />
          </div>
        })}
      </div>
      <div className="deck-nav">
        <button aria-label="Previous featured work" onClick={() => turn(-1)}><ArrowLeft size={18}/></button>
        <span aria-live="polite"><span className="sr-only">{picks[current].name}</span>0{current+1} <i/> 0{picks.length}</span>
        <button aria-label="Next featured work" onClick={() => turn(1)}><ArrowRight size={18}/></button>
      </div>
    </div>
    <GameModal game={game} onClose={() => setGame(null)}/>
    <ArtworkLightbox artwork={art} artworks={ARTWORKS} onClose={() => setArt(null)} onSelect={setArt}/>
  </>
}

export function HeroSection({onNavigate}: {onNavigate: (id: SectionId) => void}) {
  const {socials, bio, titles, location} = PERSONAL_INFO;
  return <section id="hero">
    <div className="wrap intro">
      <div className="intro-copy">
        <div className="eyebrow"><span className="spark">✦</span>{titles[0]} &nbsp;/&nbsp; C# & Unity</div>
        <h1>Fakhriyor<br/><em>Akhmedov</em></h1>
        <p>{bio}</p>
        <div className="actions">
          <button className="primary" onClick={() => onNavigate('gamedev')}>View projects <ArrowDown size={17}/></button>
          <button className="secondary" onClick={() => onNavigate('contact')}>Get in touch <ArrowUpRight size={17}/></button>
        </div>
        <div className="profiles">
          <a href={socials.github} aria-label="GitHub"><Github/></a>
          <a href={socials.linkedin} aria-label="LinkedIn"><Linkedin/></a>
          <a href={socials.telegram} aria-label="Telegram"><Send/></a>
          <span>{location}</span>
        </div>
      </div>
      <FeaturedDeck/>
    </div>
  </section>
}
