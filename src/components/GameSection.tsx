import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { GAME_PROJECTS } from '../data/portfolioData';
import { GameProject } from '../types';
import { GameCard } from './GameCard';
import { GameModal } from './GameModal';
import { Gamepad2, Sparkles, Layers, Terminal, MonitorPlay } from 'lucide-react';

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
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold theme-badge mb-3">
              <Gamepad2 className="w-3.5 h-3.5 text-purple-400" />
              <span>01 / Game development</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight theme-text-primary">
              Game projects
            </h2>
            <p className="mt-3 text-sm sm:text-base theme-text-secondary max-w-2xl leading-relaxed">
              Gameplay mechanics, character controllers, and procedural animation built in Unity.
            </p>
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

        {/* Feature Highlights Row */}
        <motion.div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-2xl border theme-border theme-card flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
              <MonitorPlay className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono theme-text-muted">Procedural Animation</div>
              <div className="text-sm font-bold theme-text-primary">Inverse Kinematics & Locomotion</div>
            </div>
          </div>
          <div className="p-4 rounded-2xl border theme-border theme-card flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono theme-text-muted">Custom Rendering</div>
              <div className="text-sm font-bold theme-text-primary">Pixel-Perfect Tracking & Shaders</div>
            </div>
          </div>
          <div className="p-4 rounded-2xl border theme-border theme-card flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono theme-text-muted">Game Mechanics</div>
              <div className="text-sm font-bold theme-text-primary">Spatial Puzzles & Physics</div>
            </div>
          </div>
        </motion.div>

        {/* Games Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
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
