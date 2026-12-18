import { useState } from 'react';
import { GAME_PROJECTS } from '../data/portfolioData';
import { GameProject } from '../types';
import { CollectibleCardFrame } from './CollectibleCardFrame';
import { CollectionCount } from './Collection';
import { GameModal } from './GameModal';

const engines = ['All', ...new Set(GAME_PROJECTS.map(g => g.engine))];

export function GameSection() {
  const [selected, setSelected] = useState<GameProject | null>(null);
  const [engine, setEngine] = useState('All');

  return <section id="gamedev">
    <div className="wrap">
      <div className="section-head">
        <div>
          <CollectionCount works={GAME_PROJECTS}/>
          <h2>Game <em>projects</em></h2>
        </div>
        <div className="filters">{engines.map(name =>
          <button key={name} aria-pressed={engine === name}
            id={'engine-filter-' + name.toLowerCase().replace(/ /g, '-')}
            onClick={() => setEngine(name)}>{name}</button>
        )}</div>
      </div>
      <div className="game-shelf">
        {GAME_PROJECTS.map((game, index) => (engine === 'All' || game.engine === engine) &&
          <CollectibleCardFrame key={game.id} work={game} number={index + 1}
            open={selected === game} onOpen={() => setSelected(game)}/>
        )}
      </div>
    </div>
    <GameModal game={selected} onClose={() => setSelected(null)}/>
  </section>;
}
