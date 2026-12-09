import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  CreditCard,
  FileCheck2,
  GraduationCap,
  Layers,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  BTS_CATEGORIES,
  BTS_PROGRAMS,
  BtsProgram,
  IMAGES,
  PageId,
} from '../data/schoolData';
import {
  EXACT_BTS_PAGES,
  ExactBtsSection,
  ExactContentItem,
} from '../data/exactPagesData';

interface BtsProgramPageProps {
  activeBts: BtsProgram;
  onNavigate: (page: PageId, opts?: { bts?: BtsProgram; tab?: string }) => void;
}

interface OrderedChapter {
  id: string;
  num: string;
  heading: string;
  blocks: ExactContentItem[][];
}

const EASE_SOFT = [0.16, 1, 0.3, 1] as const;

const STUDIO_PHOTOS = {
  finance: '/src/assets/images/filiere_finance_banque_1796812019876.jpg',
  tourisme: '/src/assets/images/filiere_tourisme_hotellerie_1796812020467.jpg',
  modeLuxe: '/src/assets/images/filiere_mode_luxe_1796812021196.jpg',
  atelier: '/src/assets/images/campus_innovation_atelier_1796812020750.jpg',
  jury: '/src/assets/images/bts_soutenance_jury_1796813153749.jpg',
  entreprise: '/src/assets/images/bts_entreprises_partenariat_1796813153583.jpg',
  cyberLab: '/src/assets/images/bts_cyber_reseaux_lab_1796813155303.jpg',
  gastronomie: '/src/assets/images/bts_gastronomie_management_1796813155361.jpg',
  bibliotheque: '/src/assets/images/bts_etudiants_bibliotheque_1796813155577.jpg',
  diplome: '/src/assets/images/bts_ceremonie_diplome_1796813155971.jpg',
};

function getProgramVisualSuite(program: BtsProgram) {
  const isCulinaryOrResto = program.id === 'mur' || program.id === 'mupc';

  switch (program.category) {
    case 'Finance':
      return {
        heroScenes: [
          {
            label: 'Conseil & Finance',
            src: STUDIO_PHOTOS.finance,
            alt: `${program.shortTitle} en environnement bancaire et financier`,
          },
          {
            label: 'Atelier Projets',
            src: STUDIO_PHOTOS.atelier,
            alt: 'Étudiants en séance de stratégie financière',
          },
          {
            label: 'Immersion Entreprise',
            src: STUDIO_PHOTOS.entreprise,
            alt: 'Accompagnement en entreprise partenaire',
          },
        ],
        presentationMain: STUDIO_PHOTOS.finance,
        presentationInset: STUDIO_PHOTOS.atelier,
        objectivesBg: STUDIO_PHOTOS.entreprise,
        programmeBanner: STUDIO_PHOTOS.jury,
        programmeSide: STUDIO_PHOTOS.bibliotheque,
        careerTrio: [
          { title: 'Environnement Bancaire & Conseil', src: STUDIO_PHOTOS.finance },
          { title: 'Entreprises & Cabinets', src: STUDIO_PHOTOS.entreprise },
          { title: 'Promotion & Diplôme', src: STUDIO_PHOTOS.diplome },
        ],
        poursuite: STUDIO_PHOTOS.diplome,
        pedagogyPrimary: STUDIO_PHOTOS.jury,
        pedagogySecondary: IMAGES.campusDistance,
        modalities: STUDIO_PHOTOS.entreprise,
        financing: IMAGES.alternance,
      };

    case 'Tourisme et Hôtellerie':
      return {
        heroScenes: [
          {
            label: isCulinaryOrResto ? 'Restauration & Service' : 'Hôtellerie & Accueil',
            src: isCulinaryOrResto ? STUDIO_PHOTOS.gastronomie : STUDIO_PHOTOS.tourisme,
            alt: `${program.shortTitle} en situation professionnelle`,
          },
          {
            label: 'Management & Accueil',
            src: isCulinaryOrResto ? STUDIO_PHOTOS.tourisme : STUDIO_PHOTOS.gastronomie,
            alt: 'Gestion d’établissement touristique et hôtelier',
          },
          {
            label: 'Campus Cité Descartes',
            src: STUDIO_PHOTOS.atelier,
            alt: 'Espace collaboratif MARNE LA VALLÉE BTS',
          },
        ],
        presentationMain: isCulinaryOrResto ? STUDIO_PHOTOS.gastronomie : STUDIO_PHOTOS.tourisme,
        presentationInset: STUDIO_PHOTOS.atelier,
        objectivesBg: isCulinaryOrResto ? STUDIO_PHOTOS.tourisme : STUDIO_PHOTOS.gastronomie,
        programmeBanner: STUDIO_PHOTOS.jury,
        programmeSide: STUDIO_PHOTOS.bibliotheque,
        careerTrio: [
          { title: 'Hôtellerie Contemporaine', src: STUDIO_PHOTOS.tourisme },
          { title: 'Restauration & Brigade', src: STUDIO_PHOTOS.gastronomie },
          { title: 'Réseau Entreprises', src: STUDIO_PHOTOS.entreprise },
        ],
        poursuite: STUDIO_PHOTOS.diplome,
        pedagogyPrimary: STUDIO_PHOTOS.jury,
        pedagogySecondary: STUDIO_PHOTOS.bibliotheque,
        modalities: STUDIO_PHOTOS.entreprise,
        financing: IMAGES.alternance,
      };

    case 'Mode et Luxe':
      return {
        heroScenes: [
          {
            label: 'Studio Mode & Luxe',
            src: STUDIO_PHOTOS.modeLuxe,
            alt: `${program.shortTitle} dans un studio parisien`,
          },
          {
            label: 'Relation Client Haut de Gamme',
            src: STUDIO_PHOTOS.tourisme,
            alt: 'Accueil et conseil clientèle d’excellence',
          },
          {
            label: 'Atelier Innovation',
            src: STUDIO_PHOTOS.atelier,
            alt: 'Travail collaboratif de collection et retail',
          },
        ],
        presentationMain: STUDIO_PHOTOS.modeLuxe,
        presentationInset: STUDIO_PHOTOS.atelier,
        objectivesBg: STUDIO_PHOTOS.jury,
        programmeBanner: STUDIO_PHOTOS.modeLuxe,
        programmeSide: STUDIO_PHOTOS.bibliotheque,
        careerTrio: [
          { title: 'Showrooms & Maisons', src: STUDIO_PHOTOS.modeLuxe },
          { title: 'Management Retail', src: IMAGES.commerceVente },
          { title: 'Diplômés à Paris', src: STUDIO_PHOTOS.diplome },
        ],
        poursuite: STUDIO_PHOTOS.diplome,
        pedagogyPrimary: STUDIO_PHOTOS.jury,
        pedagogySecondary: STUDIO_PHOTOS.modeLuxe,
        modalities: STUDIO_PHOTOS.entreprise,
        financing: IMAGES.alternance,
      };

    case 'Technologie et data innovation':
      return {
        heroScenes: [
          {
            label: 'Lab Cybersécurité & Réseaux',
            src: STUDIO_PHOTOS.cyberLab,
            alt: `Laboratoire informatique ${program.shortTitle}`,
          },
          {
            label: 'Data & Systèmes',
            src: IMAGES.techData,
            alt: 'Analyse de données et architectures digitales',
          },
          {
            label: 'Campus Innovation',
            src: STUDIO_PHOTOS.atelier,
            alt: 'Espace projets numériques Cité Descartes',
          },
        ],
        presentationMain: STUDIO_PHOTOS.cyberLab,
        presentationInset: IMAGES.techData,
        objectivesBg: STUDIO_PHOTOS.cyberLab,
        programmeBanner: IMAGES.techData,
        programmeSide: STUDIO_PHOTOS.bibliotheque,
        careerTrio: [
          { title: 'Infrastructure & Réseaux', src: STUDIO_PHOTOS.cyberLab },
          { title: 'Projets Entreprise', src: STUDIO_PHOTOS.entreprise },
          { title: 'Innovation Numérique', src: STUDIO_PHOTOS.atelier },
        ],
        poursuite: STUDIO_PHOTOS.diplome,
        pedagogyPrimary: STUDIO_PHOTOS.cyberLab,
        pedagogySecondary: IMAGES.campusDistance,
        modalities: STUDIO_PHOTOS.entreprise,
        financing: IMAGES.alternance,
      };

    case 'Management et Gestion':
      return {
        heroScenes: [
          {
            label: 'Pilotage & Stratégie',
            src: STUDIO_PHOTOS.atelier,
            alt: `${program.shortTitle} en atelier de gestion`,
          },
          {
            label: 'Partenariat Entreprise',
            src: STUDIO_PHOTOS.entreprise,
            alt: 'Gestion opérationnelle et direction de PME',
          },
          {
            label: 'Soutenance & Projets',
            src: STUDIO_PHOTOS.jury,
            alt: 'Présentation devant jury professionnel',
          },
        ],
        presentationMain: STUDIO_PHOTOS.entreprise,
        presentationInset: STUDIO_PHOTOS.atelier,
        objectivesBg: STUDIO_PHOTOS.jury,
        programmeBanner: STUDIO_PHOTOS.atelier,
        programmeSide: STUDIO_PHOTOS.bibliotheque,
        careerTrio: [
          { title: 'Direction & PME', src: STUDIO_PHOTOS.entreprise },
          { title: 'Gestion de Projets', src: STUDIO_PHOTOS.atelier },
          { title: 'Réseau Diplômés', src: STUDIO_PHOTOS.diplome },
        ],
        poursuite: STUDIO_PHOTOS.diplome,
        pedagogyPrimary: STUDIO_PHOTOS.jury,
        pedagogySecondary: IMAGES.campusDistance,
        modalities: STUDIO_PHOTOS.entreprise,
        financing: IMAGES.alternance,
      };

    case 'Commerce – Vente':
    default:
      return {
        heroScenes: [
          {
            label: 'Commerce & Négociation',
            src: IMAGES.commerceVente,
            alt: `${program.shortTitle} en action commerciale`,
          },
          {
            label: 'Soutenance Stratégique',
            src: STUDIO_PHOTOS.jury,
            alt: 'Présentation de stratégie commerciale devant jury',
          },
          {
            label: 'Immersion Alternance',
            src: STUDIO_PHOTOS.entreprise,
            alt: 'Négociation et développement client en entreprise',
          },
        ],
        presentationMain: IMAGES.commerceVente,
        presentationInset: STUDIO_PHOTOS.atelier,
        objectivesBg: STUDIO_PHOTOS.jury,
        programmeBanner: STUDIO_PHOTOS.atelier,
        programmeSide: STUDIO_PHOTOS.bibliotheque,
        careerTrio: [
          { title: 'Négociation & Clientèle', src: IMAGES.commerceVente },
          { title: 'Grands Comptes & PME', src: STUDIO_PHOTOS.entreprise },
          { title: 'Succès & Diplôme', src: STUDIO_PHOTOS.diplome },
        ],
        poursuite: STUDIO_PHOTOS.diplome,
        pedagogyPrimary: STUDIO_PHOTOS.jury,
        pedagogySecondary: IMAGES.campusDistance,
        modalities: STUDIO_PHOTOS.entreprise,
        financing: IMAGES.alternance,
      };
  }
}

const CHAPTER_ORDER = [
  'Présentation',
  'Objectifs de la formation',
  'Programme de la formation',
  'Débouchés',
  "Poursuite d'étude",
  'Méthode pédagogique et évaluation',
  'Modalités et délais d’accès',
  'Prérequis',
  'Durée',
  'Financement',
  'Prix',
];

function buildOrderedChapters(sections: ExactBtsSection[]): OrderedChapter[] {
  const mergedModalitiesItems: ExactContentItem[] = [];
  const groupedByHeading = new Map<string, ExactContentItem[][]>();
  const unknownOrder: string[] = [];

  for (const sec of sections) {
    if (
      sec.heading === 'Modalités et délais d’accès' ||
      sec.heading === 'Modalités' ||
      sec.heading === 'L’accès à nos formations peut être initié :'
    ) {
      if (sec.heading !== 'Modalités et délais d’accès') {
        mergedModalitiesItems.push({ type: 'sub', text: sec.heading });
      }
      mergedModalitiesItems.push(...sec.items);
      continue;
    }

    if (!groupedByHeading.has(sec.heading)) {
      groupedByHeading.set(sec.heading, []);
      if (!CHAPTER_ORDER.includes(sec.heading)) {
        unknownOrder.push(sec.heading);
      }
    }
    groupedByHeading.get(sec.heading)!.push(sec.items);
  }

  if (mergedModalitiesItems.length > 0) {
    groupedByHeading.set('Modalités et délais d’accès', [mergedModalitiesItems]);
  }

  const finalOrder = [...CHAPTER_ORDER, ...unknownOrder];
  const chapters: OrderedChapter[] = [];

  for (const heading of finalOrder) {
    const blocks = groupedByHeading.get(heading);
    if (!blocks || blocks.length === 0) continue;
    const idx = chapters.length + 1;
    chapters.push({
      id: `chap-${idx}`,
      num: String(idx).padStart(2, '0'),
      heading,
      blocks,
    });
  }

  return chapters;
}

const RenderTextLines: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const lines = text.split('\n');
  return (
    <p className={className}>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </p>
  );
};

export const BtsProgramPage: React.FC<BtsProgramPageProps> = ({ activeBts, onNavigate }) => {
  const exactBts = EXACT_BTS_PAGES[activeBts.id];
  const visuals = useMemo(() => getProgramVisualSuite(activeBts), [activeBts]);

  const chapters = useMemo(
    () => (exactBts ? buildOrderedChapters(exactBts.sections) : []),
    [exactBts]
  );

  const [activeChapterId, setActiveChapterId] = useState<string>(chapters[0]?.id ?? 'chap-1');
  const [selectedSector, setSelectedSector] = useState<string>(activeBts.category);
  const [heroSceneIdx, setHeroSceneIdx] = useState<number>(0);
  const [pedagogyPhotoIdx, setPedagogyPhotoIdx] = useState<number>(0);

  const flowRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const heroParallaxY = useTransform(scrollY, [0, 560], [0, 40]);

  const { scrollYProgress: flowProgress } = useScroll({
    target: flowRef,
    offset: ['start 25%', 'end 80%'],
  });
  const smoothFlowProgress = useSpring(flowProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    setSelectedSector(activeBts.category);
    setHeroSceneIdx(0);
    setPedagogyPhotoIdx(0);
    if (chapters[0]?.id) {
      setActiveChapterId(chapters[0].id);
    }
  }, [activeBts, chapters]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSceneIdx((prev) => (prev + 1) % visuals.heroScenes.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [visuals.heroScenes.length]);

  useEffect(() => {
    if (chapters.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );

    chapters.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [chapters]);

  const presSec = exactBts?.sections.find((s) => s.heading === 'Présentation');
  const leadPara =
    presSec?.items.find(
      (it) =>
        it.type === 'p' &&
        !it.text.startsWith('Titre enregistré') &&
        !it.text.startsWith('Certification :')
    )?.text || activeBts.summary;

  const sectorPrograms = BTS_PROGRAMS.filter((p) => p.category === selectedSector);
  const related = BTS_PROGRAMS.filter(
    (p) => p.category === activeBts.category && p.id !== activeBts.id
  );

  const jumpToChapter = (id: string) => {
    setActiveChapterId(id);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 128;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const renderVerbatims = (
    items: ExactContentItem[],
    variant: 'light' | 'dark' | 'grid-li' = 'light'
  ) => {
    const textMuted = variant === 'dark' ? 'text-white/90' : 'text-[#3B4E63]';
    const textStrong = variant === 'dark' ? 'text-white' : 'text-[#27293E]';
    const checkColor = variant === 'dark' ? 'text-[#7FE5DF]' : 'text-[#14B4AC]';

    if (variant === 'grid-li') {
      const elements: React.ReactNode[] = [];
      let liBuffer: ExactContentItem[] = [];

      const flushLis = (keyPrefix: string) => {
        if (liBuffer.length === 0) return;
        const captured = [...liBuffer];
        liBuffer = [];
        elements.push(
          <div
            key={`grid-${activeBts.id}-${keyPrefix}`}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1.5"
          >
            {captured.map((liItem, idx) => (
              <motion.div
                key={`${activeBts.id}-${keyPrefix}-${idx}`}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: EASE_SOFT }}
                className="group relative overflow-hidden flex items-start gap-3 rounded-xl border border-slate-200/90 bg-[#F8F9FC] px-4 py-3.5 text-[14.5px] font-medium leading-relaxed text-[#27293E] transition-colors duration-200 hover:border-[#14B4AC] hover:bg-white hover:shadow-[0_10px_24px_rgba(39,41,62,0.07)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#14B4AC] to-[#EE5A28] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                />
                <CheckCircle2 className="h-4 w-4 text-[#14B4AC] mt-0.5 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:text-[#EE5A28]" />
                <span>{liItem.text}</span>
              </motion.div>
            ))}
          </div>
        );
      };

      items.forEach((item, idx) => {
        if (item.type === 'li') {
          liBuffer.push(item);
          return;
        }
        flushLis(String(idx));
        const nextIsLi = items[idx + 1]?.type === 'li';
        const isSectionLeadP =
          item.type === 'sub' ||
          nextIsLi ||
          item.text.startsWith('Matières') ||
          item.text.startsWith('Examen National') ||
          item.text.startsWith('Programme de 3');

        if (isSectionLeadP) {
          elements.push(
            <div
              key={`sub-${activeBts.id}-${idx}`}
              className="pt-3 pb-2 border-b border-slate-100 flex items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-sm bg-[#14B4AC] shrink-0"
              />
              <h3 className="font-display text-[16px] sm:text-[17px] font-bold text-[#27293E]">
                {item.text}
              </h3>
            </div>
          );
        } else {
          elements.push(
            <RenderTextLines
              key={`p-${activeBts.id}-${idx}`}
              text={item.text}
              className="text-[15.5px] leading-[1.75] text-[#3B4E63]"
            />
          );
        }
      });
      flushLis('end');
      return <div className="space-y-4">{elements}</div>;
    }

    return (
      <div className="space-y-3.5">
        {items.map((item, ii) => {
          if (item.type === 'sub') {
            return (
              <h3 key={ii} className={`pt-2 font-display text-base font-bold ${textStrong}`}>
                {item.text}
              </h3>
            );
          }
          if (item.type === 'li') {
            return (
              <div
                key={ii}
                className={`flex items-start gap-2.5 text-[15px] leading-relaxed ${textMuted}`}
              >
                <CheckCircle2 className={`h-4 w-4 mt-1 shrink-0 ${checkColor}`} />
                <span>{item.text}</span>
              </div>
            );
          }
          if (item.text.includes('https://marnevalleebts.fr/tarifs-et-financements/')) {
            const prefix = item.text.replace(
              'https://marnevalleebts.fr/tarifs-et-financements/',
              ''
            );
            return (
              <div key={ii} className={`text-[15.5px] leading-relaxed ${textMuted}`}>
                <span>{prefix}</span>
                <button
                  type="button"
                  onClick={() => onNavigate('tarifs')}
                  className={`font-semibold underline transition-colors cursor-pointer ${
                    variant === 'dark'
                      ? 'text-[#7FE5DF] hover:text-white'
                      : 'text-[#0D8A84] hover:text-[#EE5A28]'
                  }`}
                >
                  https://marnevalleebts.fr/tarifs-et-financements/
                </button>
              </div>
            );
          }
          return (
            <RenderTextLines
              key={ii}
              text={item.text}
              className={`text-[15.5px] leading-[1.75] ${textMuted}`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-[#F8F9FC]">
      {/* 1. HERO ÉQUILIBRÉ (60% PHOTO & PROPRETÉ · 30% MARINE & TURQUOISE · 10% ACCENT ORANGE) */}
      <section className="pt-3 lg:pt-4 pb-8">
        <div className="mx-auto max-w-[1360px] px-3 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-[#27293E] min-h-[440px] lg:min-h-[510px] flex flex-col justify-between shadow-[0_26px_64px_rgba(39,41,62,0.22)]">
            {/* Photographic multi-scene backdrop */}
            <motion.div
              style={{ y: heroParallaxY }}
              className="pointer-events-none absolute -inset-6"
            >
              <AnimatePresence mode="sync">
                <motion.img
                  key={visuals.heroScenes[heroSceneIdx].src}
                  src={visuals.heroScenes[heroSceneIdx].src}
                  alt={visuals.heroScenes[heroSceneIdx].alt}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 0.84, scale: 1.01 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: EASE_SOFT }}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </AnimatePresence>
            </motion.div>

            {/* Measured Navy scrims + balanced subtle Turquoise & Orange depth */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#27293E]/94 via-[#27293E]/76 to-[#27293E]/25" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E] via-[#27293E]/20 to-[#27293E]/45" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-16 h-96 w-96 rounded-full bg-[#14B4AC]/22 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#EE5A28]/16 blur-3xl"
            />

            {/* Top Brand Accent Line (Noir -> Turquoise -> Orange) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#27293E] via-[#14B4AC] to-[#EE5A28] z-20"
            />

            {/* Breadcrumb Bar */}
            <div className="relative z-10 px-6 sm:px-10 lg:px-14 pt-6 sm:pt-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3.5 text-xs">
                <div className="flex items-center gap-2 text-white/80">
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#7FE5DF] hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Accueil</span>
                  </button>
                  <span aria-hidden="true" className="text-white/35">
                    /
                  </span>
                  <span className="text-white/80">Nos programmes BTS</span>
                  <span aria-hidden="true" className="text-white/35">
                    /
                  </span>
                  <span className="font-semibold text-white">{activeBts.shortTitle}</span>
                </div>
                <div className="text-[#7FE5DF] font-medium tabular-nums">
                  {activeBts.modalities.join(' · ')}
                </div>
              </div>
            </div>

            {/* Hero Main Copy + 3-Photo Thumbnails */}
            <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-9 lg:py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <motion.div
                key={activeBts.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_SOFT }}
                className="max-w-3xl"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-[#7FE5DF]">
                  <span>{activeBts.category}</span>
                  <span aria-hidden="true" className="text-[#EE5A28]">
                    ·
                  </span>
                  <span className="tabular-nums text-white/90">{activeBts.rncp}</span>
                  <span aria-hidden="true" className="text-[#EE5A28]">
                    ·
                  </span>
                  <span>{activeBts.level}</span>
                </div>
                <h1 className="mt-2.5 font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                  {exactBts?.h1 || activeBts.title}
                </h1>
                <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-white/90 max-w-2xl">
                  {leadPara}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate('candidater', { tab: 'post-bac', bts: activeBts })}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[#EE5A28] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(238,90,40,0.34)] hover:bg-[#D84B1D] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Je candidate à ce BTS</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate('tarifs')}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#14B4AC]/65 bg-[#27293E]/70 backdrop-blur-md px-5 py-3.5 text-sm font-medium text-white hover:bg-[#14B4AC] hover:border-[#14B4AC] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Tarifs &amp; Financements</span>
                  </motion.button>
                </div>
              </motion.div>

              {/* Interactive Live Scene Thumbnails */}
              <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
                <div className="text-[11px] font-semibold tracking-wider text-white/75">
                  {visuals.heroScenes[heroSceneIdx].label}
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#27293E]/75 backdrop-blur-xl p-2 shadow-xl">
                  {visuals.heroScenes.map((sc, sIdx) => {
                    const isSel = heroSceneIdx === sIdx;
                    return (
                      <button
                        key={sc.label}
                        type="button"
                        onClick={() => setHeroSceneIdx(sIdx)}
                        aria-label={sc.label}
                        className={`group relative h-14 w-20 sm:h-16 sm:w-24 overflow-hidden rounded-xl transition-all duration-300 cursor-pointer ${
                          isSel
                            ? 'ring-2 ring-[#14B4AC] scale-[1.03]'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={sc.src}
                          alt={sc.label}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E]/85 via-transparent to-transparent" />
                        <span
                          className={`absolute bottom-1 left-1.5 right-1.5 text-left text-[10px] font-bold truncate ${
                            isSel ? 'text-[#7FE5DF]' : 'text-white'
                          }`}
                        >
                          0{sIdx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 2. BARRE FILIÈRES & BTS SOBRE AVEC TOUCHES TURQUOISE & ORANGE */}
          <div className="mt-5 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-[0_14px_34px_rgba(39,41,62,0.05)] space-y-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {BTS_CATEGORIES.map((cat) => {
                const isActive = selectedSector === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedSector(cat)}
                    className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 hover:text-[#27293E] hover:bg-[#F8F9FC]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sectorTabActive"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#27293E]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pt-1.5 border-t border-slate-100 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {sectorPrograms.map((prog) => {
                const isCurrent = prog.id === activeBts.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => onNavigate('bts-detail', { bts: prog })}
                    className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isCurrent
                        ? 'border-[#EE5A28] bg-[#FFF4F0] text-[#C84317] shadow-sm'
                        : 'border-slate-200 bg-white text-[#27293E] hover:border-[#14B4AC] hover:text-[#0D8A84]'
                    }`}
                  >
                    {prog.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. MOBILE STICKY CHAPTER JUMP BAR */}
      <div className="lg:hidden sticky top-[104px] z-30 border-y border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="flex items-center gap-2 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {chapters.map((ch) => {
            const isCurrent = activeChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(ch.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#27293E] text-white'
                    : 'bg-[#F8F9FC] text-slate-600 hover:text-[#27293E]'
                }`}
              >
                <span className="tabular-nums mr-1 text-[#EE5A28]">{ch.num}.</span>
                <span>{ch.heading}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. ARCHITECTURE TITRE APRÈS TITRE ÉQUILIBRÉE */}
      <section ref={flowRef} className="mx-auto max-w-[1360px] px-3 sm:px-6 lg:px-8 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT RAIL */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-32 space-y-5">
            <nav
              aria-label="Structure du programme titre après titre"
              className="relative rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_14px_34px_rgba(39,41,62,0.05)]"
            >
              <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-slate-100">
                <span className="text-xs font-semibold tracking-wider text-[#0D8A84]">
                  Structure du programme
                </span>
                <span className="text-xs font-semibold text-slate-400 tabular-nums">
                  {chapters.length} titres
                </span>
              </div>

              <div className="relative pl-3">
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1 bottom-1 w-[2px] rounded-full bg-slate-100 overflow-hidden"
                >
                  <motion.div
                    style={{ scaleY: smoothFlowProgress }}
                    className="h-full w-full origin-top bg-gradient-to-b from-[#14B4AC] via-[#EE5A28] to-[#27293E]"
                  />
                </div>

                <ul className="space-y-1">
                  {chapters.map((ch) => {
                    const isCurrent = activeChapterId === ch.id;
                    return (
                      <li key={ch.id} className="relative">
                        <button
                          type="button"
                          onClick={() => jumpToChapter(ch.id)}
                          className={`group relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                            isCurrent
                              ? 'text-white font-semibold'
                              : 'text-[#3B4E63] hover:bg-[#EEF8F7] hover:text-[#27293E]'
                          }`}
                        >
                          {isCurrent && (
                            <motion.span
                              layoutId="activeChapterRail"
                              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                              className="absolute inset-0 rounded-xl bg-[#27293E] shadow-sm"
                            />
                          )}
                          <span
                            className={`relative z-10 text-xs font-bold tabular-nums shrink-0 ${
                              isCurrent
                                ? 'text-[#FF8C66]'
                                : 'text-[#14B4AC] group-hover:text-[#EE5A28]'
                            }`}
                          >
                            {ch.num}.
                          </span>
                          <span className="relative z-10 truncate">{ch.heading}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </nav>

            {/* Dark Photographic Admission Card with balanced Orange CTA */}
            <div className="group relative overflow-hidden rounded-2xl bg-[#27293E] text-white shadow-[0_18px_42px_rgba(39,41,62,0.18)]">
              <div className="relative h-32 w-full overflow-hidden">
                <img
                  src={IMAGES.campusChamps}
                  alt="Campus MARNE LA VALLÉE BTS"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E] via-[#27293E]/35 to-transparent" />
              </div>
              <div className="p-5 pt-2 relative z-10">
                <div className="text-xs font-semibold text-[#7FE5DF] tabular-nums">
                  {activeBts.rncp} · {activeBts.level}
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold leading-snug">
                  {activeBts.shortTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                  Rentrée septembre 2026 &amp; rentrée décalée janvier – février 2027.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('candidater', { tab: 'post-bac', bts: activeBts })}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EE5A28] px-4 py-3 text-xs font-semibold text-white hover:bg-[#14B4AC] hover:text-[#27293E] transition-colors cursor-pointer"
                >
                  <span>Je candidate à ce BTS</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT COLUMN */}
          <div className="lg:col-span-9 space-y-9">
            {chapters.map((ch) => {
              const heading = ch.heading;

              /* ── 01. PRÉSENTATION ────── */
              if (heading === 'Présentation') {
                return (
                  <section
                    key={`${activeBts.id}-${ch.id}`}
                    id={ch.id}
                    className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_18px_46px_rgba(39,41,62,0.06)]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                      <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10 space-y-5">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold tracking-wider text-[#EE5A28] tabular-nums">
                            {ch.num}.
                          </span>
                          <span className="h-px w-8 bg-[#14B4AC]" aria-hidden="true" />
                          <span className="text-xs font-semibold tracking-wider text-[#0D8A84]">
                            {activeBts.category}
                          </span>
                        </div>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#27293E]">
                          {ch.heading}
                        </h2>
                        {ch.blocks.map((blockItems, bi) => (
                          <div key={bi}>{renderVerbatims(blockItems, 'light')}</div>
                        ))}
                      </div>

                      <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full bg-[#27293E] overflow-hidden group">
                        <img
                          src={visuals.presentationMain}
                          alt={`Environnement professionnel ${activeBts.shortTitle}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full lg:h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E]/95 via-[#27293E]/25 to-transparent" />
                        <div className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t border-r border-[#14B4AC]/85" />

                        <motion.div
                          whileHover={{ y: -5, scale: 1.02 }}
                          transition={{ duration: 0.25, ease: EASE_SOFT }}
                          className="hidden sm:block absolute top-5 left-5 w-44 overflow-hidden rounded-xl border border-white/25 bg-[#27293E] shadow-[0_18px_36px_rgba(0,0,0,0.4)]"
                        >
                          <div className="h-24 w-full overflow-hidden">
                            <img
                              src={visuals.presentationInset}
                              alt="Atelier collaboratif Cité Descartes"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="px-3 py-2 text-[11px] font-semibold text-[#7FE5DF]">
                            Cité Descartes · Bac+2
                          </div>
                        </motion.div>

                        <div className="absolute bottom-5 left-6 right-6 text-white">
                          <div className="h-0.5 w-10 bg-[#EE5A28] mb-2.5" aria-hidden="true" />
                          <div className="text-xs font-semibold text-[#7FE5DF] tabular-nums">
                            {activeBts.rncp} · {activeBts.level}
                          </div>
                          <div className="mt-1 font-display text-lg font-bold">
                            {activeBts.shortTitle}
                          </div>
                          <div className="mt-1 text-xs text-white/80">
                            {activeBts.modalities.join(' · ')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                );
              }

              /* ── 02. OBJECTIFS DE LA FORMATION (Noir Épuré + Lueur Turquoise & Touches Orange) */
              if (heading === 'Objectifs de la formation') {
                const allItems = ch.blocks.flat();
                const introParas = allItems.filter((it) => it.type === 'p');
                const bulletGoals = allItems.filter((it) => it.type === 'li');

                return (
                  <section
                    key={`${activeBts.id}-${ch.id}`}
                    id={ch.id}
                    className="relative overflow-hidden rounded-3xl bg-[#27293E] text-white p-7 sm:p-9 lg:p-11 shadow-[0_26px_64px_rgba(39,41,62,0.22)]"
                  >
                    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                      <img
                        src={visuals.objectivesBg}
                        alt=""
                        className="h-full w-full object-cover opacity-20 scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-[#27293E]/95 via-[#27293E]/84 to-[#27293E]/92" />
                      <div
                        className="absolute inset-0 opacity-[0.06]"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
                          backgroundSize: '56px 56px',
                        }}
                      />
                      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#14B4AC]/22 blur-3xl" />
                      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#EE5A28]/18 blur-3xl" />
                    </div>

                    <div className="relative z-10 space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
                        <div>
                          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#7FE5DF]">
                            <Target className="h-4 w-4 text-[#EE5A28]" />
                            <span className="tabular-nums text-[#FF8C66]">{ch.num}.</span>
                            <span>Compétences visées</span>
                          </div>
                          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                            {ch.heading}
                          </h2>
                        </div>
                        {bulletGoals.length > 0 && (
                          <div className="text-xs font-semibold text-[#7FE5DF] tabular-nums">
                            {bulletGoals.length} objectifs clés
                          </div>
                        )}
                      </div>

                      {introParas.map((p, pi) => (
                        <RenderTextLines
                          key={pi}
                          text={p.text}
                          className="text-[15.5px] leading-[1.75] text-white/90 max-w-4xl"
                        />
                      ))}

                      {bulletGoals.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
                          {bulletGoals.map((goal, gi) => (
                            <motion.div
                              key={`${activeBts.id}-goal-${gi}`}
                              whileHover={{ y: -3 }}
                              transition={{ duration: 0.2, ease: EASE_SOFT }}
                              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-5 transition-colors hover:border-[#14B4AC]/80 hover:bg-white/[0.11]"
                            >
                              <span
                                aria-hidden="true"
                                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#EE5A28] to-[#14B4AC] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                              />
                              <div className="flex items-start gap-3.5">
                                <span
                                  className={`text-xs font-bold tabular-nums mt-0.5 shrink-0 ${
                                    gi % 2 === 0 ? 'text-[#FF8C66]' : 'text-[#7FE5DF]'
                                  }`}
                                >
                                  {String(gi + 1).padStart(2, '0')}.
                                </span>
                                <p className="text-[14.5px] leading-relaxed text-white/92">
                                  {goal.text}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  </section>
                );
              }

              /* ── 03. PROGRAMME DE LA FORMATION ────── */
              if (heading === 'Programme de la formation') {
                return (
                  <section
                    key={`${activeBts.id}-${ch.id}`}
                    id={ch.id}
                    className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_18px_46px_rgba(39,41,62,0.06)]"
                  >
                    <div className="group relative h-56 sm:h-64 w-full overflow-hidden bg-[#27293E]">
                      <img
                        src={visuals.programmeBanner}
                        alt={`Programme ${activeBts.shortTitle}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#27293E]/94 via-[#27293E]/68 to-[#27293E]/20" />
                      <div className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t border-l border-[#14B4AC]/85" />
                      <div className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t border-r border-[#EE5A28]/85" />
                      <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-9">
                        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#7FE5DF]">
                          <BookOpen className="h-4 w-4 text-[#EE5A28]" />
                          <span className="tabular-nums text-[#FF8C66]">{ch.num}.</span>
                          <span>Référentiel officiel</span>
                        </div>
                        <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white">
                          {ch.heading}
                        </h2>
                      </div>
                    </div>

                    <div className="p-7 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                      <div className="lg:col-span-8 space-y-5">
                        {ch.blocks.map((blockItems, bi) => (
                          <div key={bi}>{renderVerbatims(blockItems, 'grid-li')}</div>
                        ))}
                      </div>
                      <div className="lg:col-span-4 relative min-h-[260px] rounded-2xl overflow-hidden bg-[#27293E] group">
                        <img
                          src={visuals.programmeSide}
                          alt="Étudiants au centre de ressources MARNE LA VALLÉE BTS"
                          referrerPolicy="no-referrer"
                          className="h-full w-full lg:h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E]/90 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <div className="text-[11px] font-semibold text-[#7FE5DF]">
                            Cité Descartes · Travaux dirigés
                          </div>
                          <div className="mt-0.5 text-sm font-bold">
                            Études de cas réels &amp; mises en situation
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                );
              }

              /* ── 04. DÉBOUCHÉS ────── */
              if (heading === 'Débouchés') {
                return (
                  <section
                    key={`${activeBts.id}-${ch.id}`}
                    id={ch.id}
                    className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 lg:p-10 shadow-[0_16px_42px_rgba(39,41,62,0.05)] space-y-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#EE5A28]">
                          <Briefcase className="h-4 w-4" />
                          <span className="tabular-nums">{ch.num}.</span>
                          <span>Métiers &amp; Insertion</span>
                        </div>
                        <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#27293E]">
                          {ch.heading}
                        </h2>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {visuals.careerTrio.map((card, cIdx) => (
                        <motion.div
                          key={card.title}
                          whileHover={{ y: -4 }}
                          transition={{ duration: 0.25, ease: EASE_SOFT }}
                          className="group relative h-44 rounded-2xl overflow-hidden bg-[#27293E]"
                        >
                          <img
                            src={card.src}
                            alt={card.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E]/90 via-[#27293E]/20 to-transparent" />
                          <div className="absolute bottom-3.5 left-4 right-4 text-white">
                            <span
                              className={`text-[11px] font-bold tabular-nums ${
                                cIdx === 1 ? 'text-[#FF8C66]' : 'text-[#7FE5DF]'
                              }`}
                            >
                              0{cIdx + 1}.
                            </span>
                            <div className="text-sm font-bold leading-snug">{card.title}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {ch.blocks.map((blockItems, bi) => (
                      <div key={bi}>{renderVerbatims(blockItems, 'grid-li')}</div>
                    ))}
                  </section>
                );
              }

              /* ── 05. POURSUITE D'ÉTUDE (Atrium Turquoise Doux) ────── */
              if (heading === "Poursuite d'étude") {
                return (
                  <section
                    key={`${activeBts.id}-${ch.id}`}
                    id={ch.id}
                    className="group rounded-3xl border border-[#14B4AC]/35 bg-[#EEF8F7] overflow-hidden shadow-[0_12px_34px_rgba(20,180,172,0.08)]"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                      <div className="md:col-span-5 relative min-h-[240px] bg-[#27293E] overflow-hidden">
                        <img
                          src={visuals.poursuite}
                          alt={`Poursuite d'études après ${activeBts.shortTitle}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full md:h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E]/85 via-transparent to-transparent" />
                        <div className="pointer-events-none absolute bottom-4 left-4 text-white">
                          <div className="text-xs font-semibold text-[#7FE5DF]">
                            Bac+2 · Bachelor · Poursuite
                          </div>
                        </div>
                      </div>
                      <div className="md:col-span-7 p-7 sm:p-9 lg:p-10 flex flex-col justify-center space-y-4">
                        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0D8A84]">
                          <GraduationCap className="h-4 w-4" />
                          <span className="tabular-nums">{ch.num}.</span>
                          <span>Évolution académique</span>
                        </div>
                        <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#27293E]">
                          {ch.heading}
                        </h2>
                        {ch.blocks.map((blockItems, bi) => (
                          <div key={bi}>{renderVerbatims(blockItems, 'light')}</div>
                        ))}
                      </div>
                    </div>
                  </section>
                );
              }

              /* ── 06. MÉTHODE PÉDAGOGIQUE ET ÉVALUATION ────── */
              if (heading === 'Méthode pédagogique et évaluation') {
                const pedPhotos = [
                  { label: 'Soutenance & Jury', src: visuals.pedagogyPrimary },
                  { label: 'Supports & Campus', src: visuals.pedagogySecondary },
                ];
                return (
                  <section
                    key={`${activeBts.id}-${ch.id}`}
                    id={ch.id}
                    className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_16px_42px_rgba(39,41,62,0.05)]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                      <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10 space-y-4">
                        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0D8A84]">
                          <Layers className="h-4 w-4 text-[#14B4AC]" />
                          <span className="tabular-nums">{ch.num}.</span>
                          <span>Pédagogie &amp; Contrôle</span>
                        </div>
                        <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#27293E]">
                          {ch.heading}
                        </h2>
                        {ch.blocks.map((blockItems, bi) => (
                          <div key={bi}>{renderVerbatims(blockItems, 'light')}</div>
                        ))}
                      </div>

                      <div className="lg:col-span-5 relative min-h-[290px] lg:min-h-full bg-[#27293E] overflow-hidden">
                        <AnimatePresence mode="sync">
                          <motion.img
                            key={pedPhotos[pedagogyPhotoIdx].src}
                            src={pedPhotos[pedagogyPhotoIdx].src}
                            alt={pedPhotos[pedagogyPhotoIdx].label}
                            referrerPolicy="no-referrer"
                            initial={{ opacity: 0, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE_SOFT }}
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        </AnimatePresence>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E]/85 via-transparent to-[#27293E]/30" />

                        <div className="absolute top-4 right-4 z-10 flex items-center gap-1 rounded-xl border border-white/15 bg-[#27293E]/75 backdrop-blur-md p-1">
                          {pedPhotos.map((pp, pIdx) => (
                            <button
                              key={pp.label}
                              type="button"
                              onClick={() => setPedagogyPhotoIdx(pIdx)}
                              className={`px-3 py-1.5 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer ${
                                pedagogyPhotoIdx === pIdx
                                  ? 'bg-[#14B4AC] text-[#27293E]'
                                  : 'text-white/80 hover:text-white'
                              }`}
                            >
                              {pp.label}
                            </button>
                          ))}
                        </div>

                        <div className="pointer-events-none absolute bottom-4 left-5 right-5 text-white">
                          <div className="text-xs font-semibold text-[#7FE5DF]">
                            {pedPhotos[pedagogyPhotoIdx].label}
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                );
              }

              /* ── 07. MODALITÉS ET DÉLAIS D'ACCÈS ────── */
              if (heading === 'Modalités et délais d’accès') {
                return (
                  <section
                    key={`${activeBts.id}-${ch.id}`}
                    id={ch.id}
                    className="rounded-3xl border border-[#14B4AC]/30 bg-white overflow-hidden shadow-[0_16px_42px_rgba(39,41,62,0.05)]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                      <div className="lg:col-span-4 relative min-h-[250px] bg-[#27293E] overflow-hidden group">
                        <img
                          src={visuals.modalities}
                          alt="Modalités d’admission et contrat d’alternance"
                          referrerPolicy="no-referrer"
                          className="h-full w-full lg:h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E]/90 via-[#27293E]/25 to-transparent" />
                        <div className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t border-l border-[#14B4AC]/80" />
                        <div className="absolute bottom-5 left-5 right-5 text-white">
                          <div className="text-xs font-semibold text-[#7FE5DF]">
                            Réponse admission sous 72h
                          </div>
                          <div className="mt-1 font-display text-lg font-bold">
                            Alternance · Initiale · Distance
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-8 p-7 sm:p-9 lg:p-10 space-y-5">
                        <div className="border-b border-slate-100 pb-4">
                          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0D8A84]">
                            <Compass className="h-4 w-4 text-[#14B4AC]" />
                            <span className="tabular-nums">{ch.num}.</span>
                            <span>Admissions &amp; Calendrier</span>
                          </div>
                          <h2 className="mt-1.5 font-display text-2xl sm:text-[28px] font-bold text-[#27293E]">
                            {ch.heading}
                          </h2>
                        </div>
                        {ch.blocks.map((blockItems, bi) => (
                          <div key={bi}>{renderVerbatims(blockItems, 'light')}</div>
                        ))}
                      </div>
                    </div>
                  </section>
                );
              }

              /* ── 08 & 09. PRÉREQUIS / DURÉE (Touches légères) ────── */
              if (heading === 'Prérequis' || heading === 'Durée') {
                const isDuration = heading === 'Durée';
                return (
                  <section
                    key={`${activeBts.id}-${ch.id}`}
                    id={ch.id}
                    className={`rounded-3xl border overflow-hidden ${
                      isDuration
                        ? 'border-[#EE5A28]/25 bg-[#FFF6F3]'
                        : 'border-slate-200/90 bg-white shadow-[0_14px_36px_rgba(39,41,62,0.04)]'
                    }`}
                  >
                    <div className="p-7 sm:p-9 space-y-5">
                      <div className="border-b border-slate-200/75 pb-4">
                        <div
                          className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wider ${
                            isDuration ? 'text-[#D84B1D]' : 'text-[#0D8A84]'
                          }`}
                        >
                          {isDuration ? (
                            <Clock className="h-4 w-4 text-[#EE5A28]" />
                          ) : (
                            <FileCheck2 className="h-4 w-4 text-[#14B4AC]" />
                          )}
                          <span className="tabular-nums">{ch.num}.</span>
                          <span>{isDuration ? 'Rythme & Volume' : 'Conditions d’admission'}</span>
                        </div>
                        <h2 className="mt-1.5 font-display text-2xl sm:text-[28px] font-bold text-[#27293E]">
                          {ch.heading}
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {ch.blocks.map((blockItems, bi) => (
                          <div
                            key={bi}
                            className={
                              bi > 0
                                ? 'md:border-l md:border-slate-200/75 md:pl-6 pt-4 md:pt-0 border-t md:border-t-0 border-slate-200/75'
                                : ''
                            }
                          >
                            {renderVerbatims(blockItems, 'light')}
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                );
              }

              /* ── 10 & 11. FINANCEMENT & PRIX ────── */
              if (heading === 'Financement' || heading === 'Prix') {
                const isPrice = heading === 'Prix';
                return (
                  <section
                    key={`${activeBts.id}-${ch.id}`}
                    id={ch.id}
                    className={`relative overflow-hidden rounded-3xl ${
                      isPrice
                        ? 'bg-[#27293E] text-white p-7 sm:p-9 lg:p-11 shadow-[0_26px_64px_rgba(39,41,62,0.22)]'
                        : 'border border-slate-200/90 bg-white overflow-hidden shadow-[0_16px_42px_rgba(39,41,62,0.05)]'
                    }`}
                  >
                    {isPrice ? (
                      <>
                        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                          <img
                            src={IMAGES.heroCampus}
                            alt=""
                            className="h-full w-full object-cover opacity-25 scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-[#27293E]/96 via-[#27293E]/86 to-[#27293E]/94" />
                          <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-[#14B4AC]/22 blur-3xl" />
                          <div className="absolute -top-16 left-1/3 h-64 w-64 rounded-full bg-[#EE5A28]/16 blur-3xl" />
                        </div>

                        <div className="relative z-10 space-y-5">
                          <div className="border-b border-white/15 pb-4">
                            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#7FE5DF]">
                              <CreditCard className="h-4 w-4 text-[#EE5A28]" />
                              <span className="tabular-nums text-[#FF8C66]">{ch.num}.</span>
                              <span>Grille tarifaire</span>
                            </div>
                            <h2 className="mt-1.5 font-display text-2xl sm:text-[28px] font-bold text-white">
                              {ch.heading}
                            </h2>
                          </div>

                          {ch.blocks.map((blockItems, bi) => (
                            <div key={bi}>{renderVerbatims(blockItems, 'dark')}</div>
                          ))}

                          <div className="pt-4 flex flex-wrap items-center gap-3.5">
                            <motion.button
                              type="button"
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() =>
                                onNavigate('candidater', { tab: 'post-bac', bts: activeBts })
                              }
                              className="inline-flex items-center gap-2 rounded-xl bg-[#EE5A28] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(238,90,40,0.34)] hover:bg-[#D84B1D] transition-colors cursor-pointer"
                            >
                              <span>Je candidate à ce BTS</span>
                              <ArrowRight className="h-4 w-4" />
                            </motion.button>
                            <motion.button
                              type="button"
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => onNavigate('tarifs')}
                              className="inline-flex items-center gap-2 rounded-xl border border-[#14B4AC]/60 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#14B4AC] hover:border-[#14B4AC] transition-colors cursor-pointer"
                            >
                              <span>Consulter tous les tarifs</span>
                            </motion.button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                        <div className="lg:col-span-7 p-7 sm:p-9 space-y-5">
                          <div className="border-b border-slate-100 pb-4">
                            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0D8A84]">
                              <ShieldCheck className="h-4 w-4 text-[#14B4AC]" />
                              <span className="tabular-nums">{ch.num}.</span>
                              <span>Solutions de prise en charge</span>
                            </div>
                            <h2 className="mt-1.5 font-display text-2xl sm:text-[28px] font-bold text-[#27293E]">
                              {ch.heading}
                            </h2>
                          </div>
                          {ch.blocks.map((blockItems, bi) => (
                            <div key={bi}>{renderVerbatims(blockItems, 'light')}</div>
                          ))}
                        </div>

                        <div className="lg:col-span-5 relative min-h-[240px] bg-[#27293E] overflow-hidden group">
                          <img
                            src={visuals.financing}
                            alt="Financement et alternance MARNE LA VALLÉE BTS"
                            referrerPolicy="no-referrer"
                            className="h-full w-full lg:h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E]/90 via-[#27293E]/25 to-transparent" />
                          <div className="absolute bottom-5 left-5 right-5 text-white">
                            <div className="text-xs font-semibold text-[#7FE5DF]">
                              Alternance · Financement personnel
                            </div>
                            <div className="mt-1 font-display text-base font-bold">
                              Accompagnement dédié vers vos solutions de financement
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </section>
                );
              }

              return (
                <section
                  key={`${activeBts.id}-${ch.id}`}
                  id={ch.id}
                  className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 space-y-4"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0D8A84]">
                    <span className="tabular-nums">{ch.num}.</span>
                    <span>{activeBts.shortTitle}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#27293E]">{ch.heading}</h2>
                  {ch.blocks.map((blockItems, bi) => (
                    <div key={bi}>{renderVerbatims(blockItems, 'light')}</div>
                  ))}
                </section>
              );
            })}
          </div>
        </div>

        {/* 5. AUTRES FORMATIONS DE LA FILIÈRE (Fidèle à l'accueil : bande orange vif -> noir + turquoise au survol) */}
        {related.length > 0 && (
          <div className="mt-14 pt-12 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <div className="text-xs font-semibold tracking-wider text-[#0D8A84]">
                  {activeBts.category}
                </div>
                <h2 className="mt-1.5 font-display text-2xl lg:text-3xl font-bold text-[#27293E]">
                  Autres formations de la filière {activeBts.category}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('tarifs')}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#EE5A28] hover:text-[#27293E] transition-colors cursor-pointer"
              >
                <span>Tarifs et financements</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((prog) => {
                const progVisuals = getProgramVisualSuite(prog);
                return (
                  <motion.button
                    key={prog.id}
                    type="button"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25, ease: EASE_SOFT }}
                    onClick={() => onNavigate('bts-detail', { bts: prog })}
                    className="group relative h-[320px] rounded-2xl overflow-hidden text-left bg-[#27293E] ring-1 ring-slate-900/10 shadow-[0_18px_36px_rgba(39,41,62,0.14)] hover:ring-2 hover:ring-[#14B4AC] hover:shadow-[0_26px_54px_rgba(20,180,172,0.22)] transition-shadow cursor-pointer"
                  >
                    <img
                      src={progVisuals.heroScenes[0].src}
                      alt={prog.title}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#27293E]/25 via-transparent to-[#27293E]/78" />

                    <div className="absolute top-4 left-4 right-4 flex items-center gap-2 text-[11.5px] font-semibold">
                      <span className="rounded-lg bg-white/95 px-2.5 py-1 text-[#27293E] shadow-sm">
                        Bac+2
                      </span>
                      <span className="rounded-lg bg-white/95 px-2.5 py-1 text-[#0D8A84] shadow-sm tabular-nums">
                        {prog.rncp}
                      </span>
                    </div>

                    <div className="absolute inset-x-3.5 bottom-3.5 overflow-hidden rounded-xl bg-[#EE5A28] px-4 py-4 flex items-center justify-between gap-3 transition-all duration-300 group-hover:bg-[#27293E]">
                      <span
                        aria-hidden="true"
                        className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#14B4AC] via-[#7FE5DF] to-[#14B4AC] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-white/90 truncate">
                          {prog.category}
                        </div>
                        <div className="mt-0.5 font-display text-[17px] font-bold leading-snug text-white line-clamp-2">
                          {prog.shortTitle}
                        </div>
                        <div className="max-h-0 overflow-hidden opacity-0 group-hover:max-h-5 group-hover:opacity-100 group-hover:mt-1 transition-all duration-300 text-[11.5px] font-semibold text-[#7FE5DF]">
                          Découvrir le programme
                        </div>
                      </div>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20 text-white transition-all group-hover:bg-[#14B4AC] group-hover:text-[#27293E]">
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
