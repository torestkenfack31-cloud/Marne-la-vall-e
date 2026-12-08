/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { SubPages } from './components/SubPages';
import { Footer } from './components/Footer';
import { BTS_PROGRAMS, BtsProgram, PageId } from './data/schoolData';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'MARNE LA VALLÉE BTS – École BTS en Alternance & Initial',
  presentation: 'Présentation de l’école – MARNE LA VALLÉE BTS',
  'espace-info': 'Espace Info & 14 missions CFA – MARNE LA VALLÉE BTS',
  'outils-pedagogiques': 'Outils et méthodes pédagogiques – MARNE LA VALLÉE BTS',
  tarifs: 'Tarifs et financements 2026-2027 – MARNE LA VALLÉE BTS',
  'bts-detail': 'Programme BTS – MARNE LA VALLÉE BTS',
  'campus-champs': 'Campus de Champs-sur-Marne – MARNE LA VALLÉE BTS',
  'campus-distance': 'Campus à Distance – MARNE LA VALLÉE BTS',
  alternance: 'Alternance & Offres – MARNE LA VALLÉE BTS',
  entreprises: 'Espace Entreprises – MARNE LA VALLÉE BTS',
  candidater: 'Candidater en BTS – MARNE LA VALLÉE BTS',
  paiements: 'Paiements en ligne – MARNE LA VALLÉE BTS',
  contact: 'Contact & Accès – MARNE LA VALLÉE BTS',
  'espace-en-ligne': 'Espace en ligne & E-learning – MARNE LA VALLÉE BTS',
  legal: 'Conditions Générales & Cookies – MARNE LA VALLÉE BTS',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [activeBts, setActiveBts] = useState<BtsProgram>(BTS_PROGRAMS[0]);
  const [activeTab, setActiveTab] = useState<string | undefined>(undefined);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (currentPage === 'bts-detail') {
      document.title = `${activeBts.shortTitle} – MARNE LA VALLÉE BTS`;
    } else {
      document.title = PAGE_TITLES[currentPage];
    }
  }, [currentPage, activeBts]);

  const handleNavigate = (page: PageId, opts?: { bts?: BtsProgram; tab?: string }) => {
    if (opts?.bts) {
      setActiveBts(opts.bts);
    }
    setActiveTab(opts?.tab);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC] text-[#27293E]">
      {/* Subtle tri-color scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#27293E] via-[#14B4AC] to-[#DD5350] origin-left z-[60] pointer-events-none"
      />

      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        <motion.div
          key={`${currentPage}-${activeBts.id}-${activeTab ?? ''}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          {currentPage === 'home' ? (
            <HomeView onNavigate={handleNavigate} />
          ) : (
            <SubPages
              page={currentPage}
              activeBts={activeBts}
              activeTab={activeTab}
              onNavigate={handleNavigate}
            />
          )}
        </motion.div>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
