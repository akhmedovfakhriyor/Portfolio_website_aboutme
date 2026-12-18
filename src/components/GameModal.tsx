import { ArrowUpRight, Github } from 'lucide-react';
import { GameProject } from '../types';
import { CardViewer } from './CardViewer';

const techniques: Record<string,string> = {
  'procedural-creatures': 'Procedural animation · Inverse kinematics & locomotion',
  'pixel-perfect-weather': 'Custom rendering · Pixel-perfect tracking & shaders',
  'umbra-arm': 'Procedural animation · Inverse kinematics',
  'vae-mond': 'Game mechanics · Spatial puzzles & physics',
};

export function GameModal({game, onClose}: {game: GameProject | null; onClose: () => void}) {
  if (!game) return null;
  const media = [...new Set([game.previewVideo ?? game.thumbnail, game.thumbnail, ...game.screenshots])];

  return <CardViewer work={game} media={media} onClose={onClose}>
    <p>{game.description}</p>
    {(game.repoUrl || game.demoUrl) && <div className="viewer-links">
      {game.repoUrl && <a href={game.repoUrl} target="_blank" rel="noreferrer"><Github size={15}/> Source</a>}
      {game.demoUrl && <a href={game.demoUrl} target="_blank" rel="noreferrer">
        {game.demoUrl.includes('itch.io') ? 'Play on Itch.io' : 'View project'} <ArrowUpRight size={15}/>
      </a>}
    </div>}
    <h3>My role</h3>
    <p>{game.myRole}</p>
    <h3>{game.status}</h3>
    <p>{game.genre.join(' · ')}</p>
    <details>
      <summary>Features</summary>
      <p>{techniques[game.id]}</p>
      <ul>{game.features.map(text => <li key={text}>{text}</li>)}</ul>
    </details>
    <details>
      <summary>Development insights</summary>
      <ul>{game.technicalChallenges.map(text => <li key={text}>{text}</li>)}</ul>
    </details>
  </CardViewer>;
}
