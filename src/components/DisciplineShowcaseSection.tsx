import { useRef } from 'react';
import { motion } from 'motion/react';
import { SectionId } from '../types';
import { Discipline3DSlider } from './Discipline3DSlider';

interface DisciplineShowcaseSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function DisciplineShowcaseSection({ onNavigate }: DisciplineShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="disciplines"
      ref={sectionRef}
      className="relative py-12 sm:py-16 lg:py-20 theme-canvas overflow-x-clip min-h-screen flex flex-col justify-center"
    >

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center will-change-transform transform-gpu"
      >
        <Discipline3DSlider onNavigate={onNavigate} headerRef={titleRef} />
        <p className="mt-8 text-center theme-text-secondary font-serif italic text-xl">Designing systems at the nexus of rigor and imagination.</p>
      </motion.div>
    </section>
  );
}
