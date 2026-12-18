import { CollectionCount } from './Collection';
import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { GAME_PROJECTS } from '../data/portfolioData';
import { GameProject } from '../types';
import { GameCard } from './GameCard';
import { GameModal } from './GameModal';

export function GameSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const [selectedGame, setSelectedGame] = useState<GameProject | null>(null);
  const [engineFilter, setEngineFilter] = useState<string>('All');

  const engines = ['All', 'Unity 2023', 'Unity 6'];

  const filteredGames = engineFilter === 'All'
    ? GAME_PROJECTS
    : GAME_PROJECTS.filter((g) => g.engine === engineFilter);

  return (
    <section id="gamedev" className="relative min-h-screen flex flex-col justify-center theme-canvas overflow-x-clip" ref={sectionRef}>

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full will-change-transform transform-gpu"
      >
        {/* Section Header */}
        <motion.div ref={titleRef} className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div className="collection-heading">
            <h2 className="theme-text-primary">Game projects</h2>
            <CollectionCount works={GAME_PROJECTS}/>
          </div>
          {/* Engine Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {engines.map((eng) => (
              <button
                key={eng}
                aria-pressed={engineFilter === eng}
                id={`engine-filter-${eng.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setEngineFilter(eng)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  engineFilter === eng
                    ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-600/30'
                    : 'border theme-border theme-card theme-text-secondary hover:theme-text-primary'
                }`}
              >
                {eng}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Games Grid */}
        <motion.div className="game-shelf grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              index={GAME_PROJECTS.indexOf(game)}
              isOpen={selectedGame?.id === game.id}
              onSelect={(g) => setSelectedGame(g)}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Game Detail Modal */}
      <GameModal
        game={selectedGame}
        onClose={() => setSelectedGame(null)}
      />
    </section>
  );
}
