import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  GraduationCap,
  MapPin,
  Briefcase,
  FileCheck2,
  Phone,
  Mail,
  CreditCard,
  UserCheck,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  BTS_CATEGORIES,
  BTS_PROGRAMS,
  BtsProgram,
  IMAGES,
  PageId,
  SCHOOL_INFO,
} from '../data/schoolData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, opts?: { bts?: BtsProgram; tab?: string }) => void;
}

type MenuKey = 'ecole' | 'bts' | 'campus' | 'candidater' | 'paiements' | 'alternance' | null;

const DROPDOWN_ITEMS: { key: Exclude<MenuKey, null>; label: string }[] = [
  { key: 'ecole', label: "L'École" },
  { key: 'bts', label: 'Nos BTS' },
  { key: 'campus', label: 'Nos Campus' },
  { key: 'candidater', label: 'Candidater' },
  { key: 'paiements', label: 'Paiements' },
  { key: 'alternance', label: 'Alternance' },
];

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [hoveredBtsCategory, setHoveredBtsCategory] = useState<string>(BTS_CATEGORIES[0]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MenuKey>('bts');
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleMouseEnter = (key: Exclude<MenuKey, null>) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(key);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 180);
  };

  const navigateAndClose = (page: PageId, opts?: { bts?: BtsProgram; tab?: string }) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(page, opts);
  };

  const activeCategoryPrograms = BTS_PROGRAMS.filter((p) => p.category === hoveredBtsCategory);

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleMouseLeave}
      className={`sticky top-0 z-50 w-full transition-all duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-[0_10px_34px_rgba(39,41,62,0.08)]'
          : 'bg-white border-slate-200/80'
      }`}
    >
      {/* Top Utility Bar (fidèle à l'ancien header : emails, numéros de téléphone & bouton Espace en ligne) */}
      <div className="bg-[#27293E] text-white border-b border-white/10">
        <div className="mx-auto flex min-h-[40px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 py-1.5 text-xs">
          {/* Emails (Desktop) + Téléphones */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 min-w-0">
            <div className="hidden md:flex items-center gap-2 text-white/85 whitespace-nowrap">
              <Mail className="h-3.5 w-3.5 text-[#14B4AC] shrink-0" />
              <a
                href={`mailto:${SCHOOL_INFO.emailContact}`}
                className="hover:text-[#7FE5DF] transition-colors"
              >
                {SCHOOL_INFO.emailContact}
              </a>
              <span className="text-white/35" aria-hidden="true">
                /
              </span>
              <a
                href={`mailto:${SCHOOL_INFO.emailAdmission}`}
                className="hover:text-[#7FE5DF] transition-colors"
              >
                {SCHOOL_INFO.emailAdmission}
              </a>
            </div>

            <div className="flex items-center gap-2 text-white/90 tabular-nums whitespace-nowrap">
              <Phone className="h-3.5 w-3.5 text-[#DD5350] shrink-0" />
              <a href="tel:+33184802488" className="hover:text-[#7FE5DF] transition-colors">
                (+33) 01 84 80 24 88
              </a>
              <span className="text-white/35" aria-hidden="true">
                /
              </span>
              <a href="tel:+33781120166" className="hover:text-[#7FE5DF] transition-colors">
                07 81 12 01 66
              </a>
            </div>
          </div>

          {/* Bouton Espace en ligne */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateAndClose('espace-en-ligne')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE5DF] ${
                currentPage === 'espace-en-ligne'
                  ? 'bg-white text-[#27293E]'
                  : 'bg-[#14B4AC] text-white hover:bg-[#DD5350] hover:text-white'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5 shrink-0" />
              <span>Espace en ligne</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1320px] items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigateAndClose('home')}
          className="flex items-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B4AC] rounded-md py-1 whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Accueil MARNE LA VALLÉE BTS"
        >
          <BrandLogo variant="dark" />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          aria-label="Navigation principale"
        >
          <button
            type="button"
            onMouseEnter={() => setOpenMenu(null)}
            onClick={() => navigateAndClose('home')}
            className={`rounded-lg px-2.5 xl:px-3 py-2 text-[13px] xl:text-[13.5px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B4AC] ${
              currentPage === 'home' && !openMenu
                ? 'bg-[#E6F7F6] text-[#0D8A84]'
                : 'text-[#27293E] hover:bg-[#F1F5F9] hover:text-[#0D8A84]'
            }`}
          >
            Accueil
          </button>

          {DROPDOWN_ITEMS.map((item) => {
            const isMenuOpen = openMenu === item.key;
            const isRouteActive =
              (item.key === 'ecole' &&
                ['presentation', 'espace-info', 'outils-pedagogiques', 'tarifs'].includes(
                  currentPage
                )) ||
              (item.key === 'bts' && currentPage === 'bts-detail') ||
              (item.key === 'campus' && ['campus-champs', 'campus-distance'].includes(currentPage)) ||
              (item.key === 'candidater' && currentPage === 'candidater') ||
              (item.key === 'paiements' && currentPage === 'paiements') ||
              (item.key === 'alternance' && ['alternance', 'entreprises'].includes(currentPage));

            return (
              <button
                key={item.key}
                type="button"
                onMouseEnter={() => handleMouseEnter(item.key)}
                onClick={() => setOpenMenu(isMenuOpen ? null : item.key)}
                aria-expanded={isMenuOpen}
                className={`group inline-flex items-center gap-1 rounded-lg px-2.5 xl:px-3 py-2 text-[13px] xl:text-[13.5px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B4AC] ${
                  isMenuOpen
                    ? 'bg-[#27293E] text-white shadow-sm'
                    : isRouteActive
                      ? 'bg-[#E6F7F6] text-[#0D8A84]'
                      : 'text-[#27293E] hover:bg-[#F1F5F9] hover:text-[#0D8A84]'
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isMenuOpen
                      ? 'rotate-180 text-[#7FE5DF]'
                      : 'text-slate-400 group-hover:text-[#14B4AC]'
                  }`}
                />
              </button>
            );
          })}

          <button
            type="button"
            onMouseEnter={() => setOpenMenu(null)}
            onClick={() => navigateAndClose('contact')}
            className={`rounded-lg px-2.5 xl:px-3 py-2 text-[13px] xl:text-[13.5px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B4AC] ${
              currentPage === 'contact' && !openMenu
                ? 'bg-[#E6F7F6] text-[#0D8A84]'
                : 'text-[#27293E] hover:bg-[#F1F5F9] hover:text-[#0D8A84]'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Mobile Burger (< lg) */}
        <div className="flex items-center lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#27293E] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B4AC] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Architectural Mega-Menu */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            key={openMenu}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => handleMouseEnter(openMenu)}
            className="hidden lg:block absolute left-0 right-0 top-full border-b border-slate-200 bg-white shadow-[0_32px_64px_rgba(39,41,62,0.14)]"
          >
            <div className="mx-auto max-w-[1320px] px-10 py-8">
              {openMenu === 'ecole' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 relative overflow-hidden rounded-2xl bg-[#27293E] text-white p-6 flex flex-col justify-between min-h-[240px]">
                    <img
                      src={IMAGES.heroCampus}
                      alt="Campus MARNE LA VALLÉE BTS"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover opacity-30"
                    />
                    <div className="relative z-10">
                      <div className="text-xs font-semibold text-[#7FE5DF]">
                        Établissement supérieur · Bac+2
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold leading-snug">
                        MARNE LA VALLÉE BTS
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-white/85">
                        Former une nouvelle génération de techniciens supérieurs compétents dans les métiers du business, du management et du digital.
                      </p>
                    </div>
                    <div className="relative z-10 pt-4">
                      <button
                        type="button"
                        onClick={() => navigateAndClose('espace-en-ligne')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#14B4AC] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#DD5350] transition-colors cursor-pointer"
                      >
                        <span>Espace en ligne</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="col-span-8 grid grid-cols-2 gap-3.5">
                    {[
                      {
                        page: 'presentation' as PageId,
                        title: 'Présentation de l’école',
                        desc: 'Qui sommes-nous, notre approche orientée vers l’emploi et notre mission.',
                      },
                      {
                        page: 'espace-info' as PageId,
                        title: 'Espace Info · Les 14 missions d’un CFA',
                        desc: 'Indicateurs de performance, suivi des apprentis et accessibilité handicap.',
                      },
                      {
                        page: 'outils-pedagogiques' as PageId,
                        title: 'Outils et méthodes pédagogiques',
                        desc: 'Plateforme E-learning, cours vidéo participatifs et documentation.',
                      },
                      {
                        page: 'tarifs' as PageId,
                        title: 'Tarifs et financements',
                        desc: 'Frais de scolarité 2026-2027 en initiale, apprentissage et moyens de financement.',
                      },
                    ].map((link) => (
                      <button
                        key={link.page}
                        type="button"
                        onClick={() => navigateAndClose(link.page)}
                        className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#F8F9FC] p-5 text-left transition-all duration-150 hover:border-[#14B4AC] hover:bg-white hover:shadow-sm cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[15px] font-semibold text-[#27293E] group-hover:text-[#0D8A84] transition-colors">
                              {link.title}
                            </span>
                            <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-[#14B4AC] group-hover:translate-x-0.5 transition-all" />
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{link.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {openMenu === 'bts' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 border-r border-slate-100 pr-6 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#0D8A84] mb-3 px-3">
                      <GraduationCap className="h-4 w-4 text-[#14B4AC]" />
                      <span>Filières & Secteurs BTS</span>
                    </div>
                    {BTS_CATEGORIES.map((category) => {
                      const isCatActive = hoveredBtsCategory === category;
                      const count = BTS_PROGRAMS.filter((p) => p.category === category).length;
                      return (
                        <button
                          key={category}
                          type="button"
                          onMouseEnter={() => setHoveredBtsCategory(category)}
                          onClick={() => setHoveredBtsCategory(category)}
                          className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-all cursor-pointer ${
                            isCatActive
                              ? 'bg-[#27293E] text-white'
                              : 'text-slate-700 hover:bg-[#F2F6F9] hover:text-[#27293E]'
                          }`}
                        >
                          <span>{category}</span>
                          <span
                            className={`text-xs tabular-nums ${
                              isCatActive ? 'text-[#7FE5DF]' : 'text-slate-400'
                            }`}
                          >
                            {count} BTS
                          </span>
                        </button>
                      );
                    })}
                    <div className="pt-3 px-1">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          if (currentPage !== 'home') {
                            onNavigate('home');
                            setTimeout(
                              () =>
                                document
                                  .getElementById('catalogue-bts')
                                  ?.scrollIntoView({ behavior: 'smooth' }),
                              120
                            );
                          } else {
                            document
                              .getElementById('catalogue-bts')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DD5350] hover:text-[#27293E] px-2.5 py-1.5 cursor-pointer"
                      >
                        <span>Voir tous les 16 BTS</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="col-span-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                        <h3 className="font-display text-lg font-bold text-[#27293E]">
                          {hoveredBtsCategory}
                        </h3>
                        <span className="text-xs text-slate-500">
                          Diplôme d’État · Niveau 5 (Bac+2) · Alternance ou Initial
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {activeCategoryPrograms.map((prog) => (
                          <button
                            key={prog.id}
                            type="button"
                            onClick={() => navigateAndClose('bts-detail', { bts: prog })}
                            className="group rounded-xl border border-slate-200/80 bg-[#F8F9FC] p-4 text-left transition-all hover:border-[#14B4AC] hover:bg-white cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11.5px] font-semibold text-[#0D8A84] tabular-nums">
                                {prog.rncp}
                              </span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#14B4AC] group-hover:translate-x-0.5 transition-all" />
                            </div>
                            <div className="mt-1 font-display text-[15px] font-bold text-[#27293E] group-hover:text-[#0D8A84] transition-colors leading-snug">
                              {prog.title}
                            </div>
                            <div className="mt-2 text-[11.5px] text-slate-500">
                              {prog.modalities.join(' · ')}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span>Rentrée septembre 2026 & rentrée décalée janvier – février 2027</span>
                      <button
                        type="button"
                        onClick={() => navigateAndClose('tarifs')}
                        className="font-semibold text-[#0D8A84] hover:text-[#DD5350] cursor-pointer"
                      >
                        Consulter les tarifs →
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {openMenu === 'campus' && (
                <div className="grid grid-cols-12 gap-6">
                  <button
                    type="button"
                    onClick={() => navigateAndClose('campus-champs')}
                    className="col-span-5 group rounded-2xl border border-slate-200/90 bg-[#F8F9FC] overflow-hidden text-left transition-all hover:border-[#14B4AC] hover:bg-white cursor-pointer flex flex-col"
                  >
                    <div className="h-36 w-full overflow-hidden">
                      <img
                        src={IMAGES.campusChamps}
                        alt="Campus de Champs-sur-Marne"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0D8A84]">
                        <MapPin className="h-3.5 w-3.5 text-[#14B4AC]" />
                        <span>Cité Descartes · Champs-sur-Marne / Noisiel</span>
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-[#27293E]">
                        Campus de Champs-sur-Marne
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        14 Rue Albert Einstein, 77420 Champs-sur-Marne — RER A Noisy-Champs (sortie 3).
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateAndClose('campus-distance')}
                    className="col-span-4 group rounded-2xl border border-slate-200/90 bg-[#F8F9FC] overflow-hidden text-left transition-all hover:border-[#14B4AC] hover:bg-white cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-36 w-full overflow-hidden">
                        <img
                          src={IMAGES.campusDistance}
                          alt="Campus à Distance MARNE LA VALLÉE BTS"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5">
                        <div className="text-xs font-semibold text-[#DD5350]">
                          Distanciel · France & International
                        </div>
                        <div className="mt-1 font-display text-lg font-bold text-[#27293E] group-hover:text-[#0D8A84] transition-colors">
                          Campus à Distance
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          Supports papier envoyés par la Poste, plateforme e-learning et professeur référent.
                        </p>
                      </div>
                    </div>
                  </button>

                  <div className="col-span-3 rounded-2xl bg-[#27293E] text-white p-6 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-semibold text-[#7FE5DF]">Accessibilité & Accès</div>
                      <h4 className="mt-2 font-display text-base font-bold">
                        Tous nos campus sont accessibles aux personnes en situation de handicap
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-white/75">
                        Attribution de tiers-temps pour passer les épreuves sur demande et sur justificatif médical.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateAndClose('contact')}
                      className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#DD5350] px-4 py-2.5 text-xs font-semibold text-white hover:bg-white hover:text-[#27293E] transition-colors cursor-pointer"
                    >
                      Nous rendre visite
                    </button>
                  </div>
                </div>
              )}

              {openMenu === 'candidater' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-8 grid grid-cols-2 gap-3.5">
                    {[
                      {
                        tab: 'hors-france',
                        title: 'Fiche d’admission étudiant hors France',
                        desc: 'Procédure d’inscription internationale et accompagnement pour votre visa long séjour étudiant.',
                      },
                      {
                        tab: 'france',
                        title: 'Fiche d’admission étudiant en France',
                        desc: 'Candidature directe pour les étudiants résidant déjà en France ou en réorientation.',
                      },
                      {
                        tab: 'post-bac',
                        title: 'Admissions Post-BAC',
                        desc: 'Intégrez votre BTS directement après le baccalauréat en formation initiale ou alternance.',
                      },
                      {
                        tab: 'distance',
                        title: 'Admission étudiant à distance',
                        desc: 'Rejoignez notre Campus à Distance avec supports postaux et suivi e-learning continu.',
                      },
                    ].map((item) => (
                      <button
                        key={item.tab}
                        type="button"
                        onClick={() => navigateAndClose('candidater', { tab: item.tab })}
                        className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#F8F9FC] p-5 text-left hover:border-[#14B4AC] hover:bg-white transition-all cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[15px] font-semibold text-[#27293E] group-hover:text-[#0D8A84]">
                              {item.title}
                            </span>
                            <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-[#14B4AC]" />
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="col-span-4 rounded-2xl bg-[#27293E] text-white p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#7FE5DF]">
                        <FileCheck2 className="h-3.5 w-3.5 text-[#14B4AC]" />
                        <span>Services Admissions · Réponse sous 72h</span>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-white/80 tabular-nums">
                        Hors de France : {SCHOOL_INFO.phoneAbroad}
                        <br />
                        En France : {SCHOOL_INFO.phoneFrance}
                        <br />
                        {SCHOOL_INFO.emailAdmission}
                      </p>
                      <p className="mt-2 text-xs text-white/60">{SCHOOL_INFO.hours}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateAndClose('paiements', { tab: 'dossier' })}
                      className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#DD5350] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
                    >
                      Régler les frais de dossier (40 €)
                    </button>
                  </div>
                </div>
              )}

              {openMenu === 'paiements' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-8 grid grid-cols-3 gap-4">
                    {[
                      {
                        tab: 'dossier',
                        title: 'Paiement frais de dossier',
                        amount: '40 €',
                        desc: 'Frais d’étude de dossier de candidature à joindre à votre fiche d’inscription.',
                      },
                      {
                        tab: 'inscription',
                        title: 'Paiement frais d’inscription',
                        amount: '1 000 €',
                        desc: 'Frais d’inscription non remboursables, valables pour deux rentrées académiques.',
                      },
                      {
                        tab: 'acompte',
                        title: 'Paiement Acompte Scolarité',
                        amount: '1 000 € min.',
                        desc: 'Acompte de scolarité remboursable sur justificatif officiel en cas de refus de visa.',
                      },
                    ].map((item, idx) => (
                      <button
                        key={item.tab}
                        type="button"
                        onClick={() => navigateAndClose('paiements', { tab: item.tab })}
                        className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#F8F9FC] p-5 text-left hover:border-[#14B4AC] hover:bg-white transition-all cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <CreditCard
                              className={`h-4 w-4 ${
                                idx === 2 ? 'text-[#DD5350]' : 'text-[#14B4AC]'
                              }`}
                            />
                            <span
                              className={`text-sm font-bold tabular-nums ${
                                idx === 2 ? 'text-[#DD5350]' : 'text-[#0D8A84]'
                              }`}
                            >
                              {item.amount}
                            </span>
                          </div>
                          <div className="mt-3 text-[15px] font-semibold text-[#27293E] group-hover:text-[#0D8A84]">
                            {item.title}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="col-span-4 rounded-2xl bg-[#EEF8F7] border border-[#14B4AC]/25 p-6 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-semibold text-[#0D8A84]">
                        Tarifs 2026-2027 & Financements
                      </div>
                      <h4 className="mt-2 font-display text-lg font-bold text-[#27293E]">
                        5 % de réduction ou jusqu’à 7 échéances
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        Aucun frais d’inscription n’est facturé aux apprentis en contrat d’apprentissage.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateAndClose('tarifs')}
                      className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#27293E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#14B4AC] transition-colors cursor-pointer"
                    >
                      Consulter la grille tarifaire
                    </button>
                  </div>
                </div>
              )}

              {openMenu === 'alternance' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#0D8A84] mb-1">
                      <Briefcase className="h-3.5 w-3.5 text-[#14B4AC]" />
                      <span>Côté Étudiants & Alternants</span>
                    </div>
                    {[
                      {
                        tab: 'guide',
                        title: 'En savoir plus sur l’alternance',
                        desc: 'Cadre légal, contrat, rémunération et protection.',
                      },
                      {
                        tab: 'offres',
                        title: 'Candidater à nos offres d’alternance',
                        desc: 'Postes à pourvoir chez nos entreprises partenaires.',
                      },
                      {
                        tab: 'recueil',
                        title: 'Fiche de recueil de l’étudiant',
                        desc: 'Déposez votre profil pour votre recherche d’entreprise.',
                      },
                    ].map((item) => (
                      <button
                        key={item.tab}
                        type="button"
                        onClick={() => navigateAndClose('alternance', { tab: item.tab })}
                        className="w-full rounded-xl border border-slate-200/80 bg-[#F8F9FC] p-3.5 text-left hover:border-[#14B4AC] hover:bg-white transition-all cursor-pointer"
                      >
                        <div className="text-sm font-semibold text-[#27293E]">{item.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                      </button>
                    ))}
                  </div>

                  <div className="col-span-4 space-y-2.5">
                    <div className="text-xs font-semibold text-[#DD5350] mb-1">
                      Entreprises & Recrutement
                    </div>
                    {[
                      {
                        tab: 'offre',
                        title: 'Déposez une offre d’alternance',
                        desc: 'Recrutez un étudiant en BTS adapté à vos missions.',
                      },
                      {
                        tab: 'salaries',
                        title: 'Formez vos salariés',
                        desc: 'Montée en compétences de vos collaborateurs.',
                      },
                    ].map((item) => (
                      <button
                        key={item.tab}
                        type="button"
                        onClick={() => navigateAndClose('entreprises', { tab: item.tab })}
                        className="w-full rounded-xl border border-slate-200/80 bg-[#F8F9FC] p-3.5 text-left hover:border-[#DD5350] hover:bg-white transition-all cursor-pointer"
                      >
                        <div className="text-sm font-semibold text-[#27293E]">{item.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                      </button>
                    ))}
                  </div>

                  <div className="col-span-4 relative overflow-hidden rounded-2xl border border-slate-200 bg-[#27293E] text-white p-6 flex flex-col justify-end min-h-[210px]">
                    <img
                      src={IMAGES.alternance}
                      alt="Alternance en entreprise"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover opacity-40"
                    />
                    <div className="relative z-10">
                      <div className="text-xs font-semibold text-[#7FE5DF]">DREETS Île-de-France</div>
                      <div className="mt-1 font-display text-lg font-bold">
                        Accompagnement vers l’emploi
                      </div>
                      <p className="mt-1 text-xs text-white/85">
                        Nos partenariats avec les entreprises facilitent votre intégration professionnelle dès la formation.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Responsive Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-slate-200 bg-white overflow-y-auto max-h-[82vh]"
          >
            <div className="px-4 py-5 space-y-2">
              <button
                type="button"
                onClick={() => navigateAndClose('home')}
                className="block w-full border-b border-slate-100 py-3 text-left text-[15px] font-semibold text-[#27293E]"
              >
                Accueil
              </button>

              {DROPDOWN_ITEMS.map((item) => {
                const isOpen = mobileAccordion === item.key;
                return (
                  <div key={item.key} className="border-b border-slate-100 pb-2">
                    <button
                      type="button"
                      onClick={() => setMobileAccordion(isOpen ? null : item.key)}
                      className="flex w-full items-center justify-between py-3 text-left text-[15px] font-semibold text-[#27293E]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pl-3 pb-3 space-y-1.5">
                        {item.key === 'ecole' && (
                          <>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('presentation')}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Présentation de l’école
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('espace-info')}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Espace Info · Les 14 missions d’un CFA
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('outils-pedagogiques')}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Outils et méthodes pédagogiques
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('tarifs')}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Tarifs et financements
                            </button>
                          </>
                        )}
                        {item.key === 'bts' &&
                          BTS_PROGRAMS.map((prog) => (
                            <button
                              key={prog.id}
                              type="button"
                              onClick={() => navigateAndClose('bts-detail', { bts: prog })}
                              className="block w-full text-left py-1.5 text-sm text-slate-600"
                            >
                              {prog.shortTitle}
                            </button>
                          ))}
                        {item.key === 'campus' && (
                          <>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('campus-champs')}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Campus de Champs-sur-Marne
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('campus-distance')}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Campus à Distance
                            </button>
                          </>
                        )}
                        {item.key === 'candidater' && (
                          <>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('candidater', { tab: 'hors-france' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Fiche d’admission étudiant hors France
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('candidater', { tab: 'france' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Fiche d’admission étudiant en France
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('candidater', { tab: 'post-bac' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Admissions Post-BAC
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('candidater', { tab: 'distance' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Admission étudiant à distance
                            </button>
                          </>
                        )}
                        {item.key === 'paiements' && (
                          <>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('paiements', { tab: 'dossier' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Paiement frais de dossier
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('paiements', { tab: 'inscription' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Paiement frais d’inscription
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('paiements', { tab: 'acompte' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Paiement Acompte Scolarité
                            </button>
                          </>
                        )}
                        {item.key === 'alternance' && (
                          <>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('alternance', { tab: 'guide' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              En savoir plus sur l’alternance
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('alternance', { tab: 'offres' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Candidater à nos offres d’alternance
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('alternance', { tab: 'recueil' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Fiche de recueil de l’étudiant
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('entreprises', { tab: 'offre' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Déposez une offre d’alternance
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateAndClose('entreprises', { tab: 'salaries' })}
                              className="block w-full text-left py-2 text-sm text-slate-600"
                            >
                              Formez vos salariés
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => navigateAndClose('contact')}
                className="block w-full border-b border-slate-100 py-3 text-left text-[15px] font-semibold text-[#27293E]"
              >
                Contact
              </button>

              <div className="pt-3 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => navigateAndClose('candidater', { tab: 'post-bac' })}
                  className="w-full rounded-lg bg-[#DD5350] py-3.5 text-center text-sm font-semibold text-white hover:bg-[#C3403D] transition-colors"
                >
                  Je candidate maintenant
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('espace-en-ligne')}
                  className="w-full rounded-lg border border-slate-200 py-3 text-center text-sm font-medium text-[#27293E]"
                >
                  Espace en ligne
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
