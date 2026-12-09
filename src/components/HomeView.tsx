import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  useInView,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MapPin,
  Train,
  Bus,
  Car,
  Check,
  Star,
  Instagram,
  X,
  Briefcase,
  Target,
  ShieldCheck,
  Laptop,
  MailCheck,
  GraduationCap,
  Building2,
  Compass,
  Globe,
} from 'lucide-react';
import {
  BTS_CATEGORIES,
  BTS_PROGRAMS,
  BtsProgram,
  HEADLINE_FILIERES,
  HOME_PILLARS,
  IMAGES,
  PageId,
  REASONS_TO_CHOOSE,
  SCHOOL_INFO,
} from '../data/schoolData';

interface HomeViewProps {
  onNavigate: (page: PageId, opts?: { bts?: BtsProgram; tab?: string }) => void;
}

const EASE_SOFT = [0.16, 1, 0.3, 1] as const;

const STUDIO_SCENES = {
  atelier: '/src/assets/images/campus_innovation_atelier_1796812020750.jpg',
  jury: '/src/assets/images/bts_soutenance_jury_1796813153749.jpg',
  entreprise: '/src/assets/images/bts_entreprises_partenariat_1796813153583.jpg',
  cyberLab: '/src/assets/images/bts_cyber_reseaux_lab_1796813155303.jpg',
  gastronomie: '/src/assets/images/bts_gastronomie_management_1796813155361.jpg',
  bibliotheque: '/src/assets/images/bts_etudiants_bibliotheque_1796813155577.jpg',
  diplome: '/src/assets/images/bts_ceremonie_diplome_1796813155971.jpg',
  finance: '/src/assets/images/filiere_finance_banque_1796812019876.jpg',
  tourisme: '/src/assets/images/filiere_tourisme_hotellerie_1796812020467.jpg',
  modeLuxe: '/src/assets/images/filiere_mode_luxe_1796812021196.jpg',
};

const HERO_GALLERY = [
  {
    label: 'Cité Descartes',
    src: IMAGES.heroCampus,
    alt: 'Campus MARNE LA VALLÉE BTS à la Cité Descartes',
  },
  {
    label: 'Atelier Projets',
    src: STUDIO_SCENES.atelier,
    alt: 'Étudiants en séance collaborative à MARNE LA VALLÉE BTS',
  },
  {
    label: 'Immersion Entreprise',
    src: STUDIO_SCENES.entreprise,
    alt: 'Accompagnement en alternance avec nos entreprises partenaires',
  },
  {
    label: 'Promotion & Diplôme',
    src: STUDIO_SCENES.diplome,
    alt: 'Réussite et remise de diplômes à Marne-la-Vallée',
  },
];

function getProgramCardImage(prog: BtsProgram): string {
  switch (prog.id) {
    case 'banque':
    case 'assurance':
      return STUDIO_SCENES.finance;
    case 'cg':
      return STUDIO_SCENES.entreprise;
    case 'muh':
    case 'tourisme':
      return STUDIO_SCENES.tourisme;
    case 'mur':
    case 'mupc':
      return STUDIO_SCENES.gastronomie;
    case 'ciel':
      return STUDIO_SCENES.cyberLab;
    case 'sio':
      return IMAGES.techData;
    case 'm2v':
    case 'mco-luxe':
      return STUDIO_SCENES.modeLuxe;
    case 'cgpme':
      return STUDIO_SCENES.atelier;
    case 'sam':
      return STUDIO_SCENES.jury;
    case 'ci':
      return STUDIO_SCENES.bibliotheque;
    case 'ndrc':
    case 'mco':
    default:
      return IMAGES.commerceVente;
  }
}

/* Animated Number Counter */
const AnimatedCounter: React.FC<{
  target: number;
  prefix?: string;
  suffix?: string;
}> = ({ target, prefix = '', suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(target);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!isInView || hasAnimated) return;
    setHasAnimated(true);
    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, hasAnimated, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
};

const KEY_FIGURES = [
  {
    prefix: '',
    target: 16,
    suffix: '',
    label: 'Formations BTS reconnues',
    detail: 'Diplômes d’État Bac+2 inscrits au RNCP',
  },
  {
    prefix: '+ ',
    target: 120,
    suffix: ' ha',
    label: 'Au cœur de la Cité Descartes',
    detail: 'Pôle universitaire, scientifique et économique',
  },
  {
    prefix: '+ ',
    target: 500,
    suffix: '',
    label: 'Entreprises sur le bassin',
    detail: 'Opportunités de stages et d’alternance',
  },
  {
    prefix: '',
    target: 72,
    suffix: 'h',
    label: 'Délai de réponse admission',
    detail: 'Traitement rapide après dépôt du dossier',
  },
];

const PARTNERS = [
  { name: 'Cité Descartes', sector: 'Pôle d’innovation · Marne-la-Vallée' },
  { name: 'Université Gustave Eiffel', sector: 'Enseignement supérieur' },
  { name: 'UGAP', sector: 'Partenaire économique local' },
  { name: 'CASDEN', sector: 'Banque & Éducation' },
  { name: 'Celeste', sector: 'Télécoms & Cloud' },
  { name: 'ESIEE Paris', sector: 'Campus technologique' },
  { name: 'ENPC · Ponts et Chaussées', sector: 'Écosystème académique' },
  { name: 'DREETS Île-de-France', sector: 'Déclaration d’activité alternance' },
  { name: 'MEI · Incubateur Descartes', sector: 'Entrepreneuriat & Coworking' },
];

const GOOGLE_REVIEWS = [
  {
    name: 'Camille Moreau',
    program: 'BTS NDRC · Alternance',
    date: 'Il y a 3 semaines',
    rating: 5,
    quote:
      'Avant de rejoindre MARNE LA VALLÉE BTS, je cherchais une école proche du RER A avec un vrai suivi pour décrocher mon contrat. Grâce à l’accompagnement de mon professeur référent et aux ateliers pratiques, j’ai signé mon alternance dès le premier mois et validé mes blocs commerciaux sereinement.',
  },
  {
    name: 'Yanis Benali',
    program: 'BTS SIO · Présentiel',
    date: 'Il y a 1 mois',
    rating: 5,
    quote:
      'Le campus à la Cité Descartes est calme, lumineux et facile d’accès depuis Noisy-Champs. Les intervenants viennent du terrain et nous font travailler sur des cas concrets informatiques directement applicables en entreprise.',
  },
  {
    name: 'Inès Kouyaté',
    program: 'BTS CGPME · Campus à Distance',
    date: 'Il y a 2 mois',
    rating: 5,
    quote:
      'En tant qu’étudiante à distance, j’ai reçu mes premiers supports papier par la Poste très rapidement, avec accès complet à la plateforme e-learning. Les retours annotés sur chaque devoir m’ont permis de progresser à mon rythme.',
  },
];

const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: IMAGES.campusChamps,
    title: 'Rentrée & Vie de Campus à Cité Descartes',
    caption:
      'Ateliers de négociation et travail collaboratif dans nos espaces lumineux à Champs-sur-Marne. Inscriptions ouvertes pour Septembre 2026 et Janvier - Février 2027.',
    date: 'Publication récente · @marnelavalleebts',
  },
  {
    id: 'ig-2',
    image: STUDIO_SCENES.jury,
    title: 'Filière Commerce & Vente en action',
    caption:
      'Nos étudiants en BTS NDRC et BTS MCO préparent leurs études de cas réels encadrés par leurs professeurs référents.',
    date: 'Campus Champs-sur-Marne · @marnelavalleebts',
  },
  {
    id: 'ig-3',
    image: STUDIO_SCENES.cyberLab,
    title: 'Technologie, Data & Cybersécurité',
    caption:
      'Immersion pratique au cœur des cursus BTS SIO et BTS CIEL : projets réseaux, solutions informatiques et innovation digitale.',
    date: 'Lab Digital · @marnelavalleebts',
  },
  {
    id: 'ig-4',
    image: STUDIO_SCENES.diplome,
    title: 'Campus à Distance & Réussite',
    caption:
      'Supports postaux complets, plateforme e-learning 24h/24 et accompagnement individuel par votre professeur référent jusqu’au diplôme.',
    date: 'E-learning · @marnelavalleebts',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Quelles sont les dates d’inscription et de rentrée ?',
    a: 'Inscriptions Ouvertes pour la rentrée décalée de Janvier - Février 2027, Inscriptions en cours pour la rentrée de Septembre 2026. Les inscriptions pour la rentrée de septembre 2026 se déroulent du 01 mars au 20 septembre 2026, et pour la rentrée décalée de janvier 2027 jusqu’au 18 du mois de décembre.',
  },
  {
    q: 'Quel est le délai de réponse après le dépôt d’une candidature ?',
    a: 'Après remplissage de la fiche d’inscription, notre école s’engage à vous répondre dans un délai de 72 heures. Les frais de dossier de 40 € sont payables en ligne via le menu Paiement frais de dossier.',
  },
  {
    q: 'Quelle est la différence entre Formation Initiale et Formation en Alternance ?',
    a: 'La Formation Initiale s’adresse aux lycéens et étudiants souhaitant intégrer un BTS directement après le Bac (déclaration auprès des rectorats compétents de la région Île-de-France). La Formation en Alternance permet de préparer son BTS tout en travaillant en entreprise avec un rythme idéal pour acquérir de l’expérience tout en étant rémunéré (numéro de déclaration d’activité délivré par le DREETS Île-de-France).',
  },
  {
    q: 'Les campus sont-ils accessibles aux personnes en situation de handicap ?',
    a: 'Oui. Tous les campus MARNE LA VALLÉE BTS sont accessibles aux personnes en situation de handicap, afin de garantir un environnement d’apprentissage inclusif et adapté à chacun. Nos évaluations s’adaptent aux situations de handicap avec attribution de tiers-temps pour passer les épreuves sur demande et sur justificatif médical.',
  },
  {
    q: 'Le statut étudiant permet-il d’obtenir un visa long séjour pour étudier en France ?',
    a: 'Oui. L’inscription en BTS chez MARNE LA VALLÉE BTS vous confère le statut d’étudiant et vous donne droit à un certificat de scolarité ainsi qu’à une carte d’étudiant valable durant toute l’année académique. Ce statut facilite l’accès aux démarches administratives pour les étudiants étrangers, notamment l’obtention d’un visa long séjour ou le renouvellement de leur titre de séjour.',
  },
];

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [studyModePreview, setStudyModePreview] = useState<'initial' | 'alternance'>('alternance');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPost, setSelectedPost] = useState<(typeof INSTAGRAM_POSTS)[number] | null>(null);
  const [heroSceneIdx, setHeroSceneIdx] = useState<number>(0);
  const [campusGalleryIdx, setCampusGalleryIdx] = useState<number>(0);
  const [activeTransportIdx, setActiveTransportIdx] = useState<number>(0);
  const [activeDistanceStep, setActiveDistanceStep] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleScrollProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const heroParallaxY = useTransform(scrollY, [0, 680], [0, 56]);

  const { scrollYProgress: aboutProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });
  const floatingPhotoY = useTransform(aboutProgress, [0, 1], [16, -20]);

  /* Interactive pointer spotlight inside the hero banner */
  const mouseX = useMotionValue(680);
  const mouseY = useMotionValue(260);
  const smoothMouseX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const heroSpotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothMouseX}px ${smoothMouseY}px, rgba(20, 180, 172, 0.22), rgba(238, 90, 40, 0.08) 45%, transparent 72%)`;

  const handleHeroPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSceneIdx((prev) => (prev + 1) % HERO_GALLERY.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, []);

  const filteredPrograms =
    selectedCategory === 'Tous'
      ? BTS_PROGRAMS
      : BTS_PROGRAMS.filter((p) => p.category === selectedCategory);

  const scrollSlider = (dir: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const step = Math.max(320, Math.round(sliderRef.current.clientWidth * 0.52));
    sliderRef.current.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#F8F9FC]">
      {/* Barre de progression fluide aux 3 couleurs */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scaleScrollProgress }}
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#27293E] via-[#14B4AC] to-[#EE5A28]"
      />
      {/* 1. BANNIÈRE D'ACCUEIL PLEINE SECTION — Mouvement cinématique, parallaxe souris & 3 couleurs (#27293E · #14B4AC · #EE5A28) */}
      <section className="relative w-full bg-[#F8F9FC] pb-14 lg:pb-20">
        <div
          onMouseMove={handleHeroPointerMove}
          className="relative w-full overflow-hidden bg-[#27293E] min-h-[560px] lg:min-h-[650px] flex flex-col justify-between shadow-[0_24px_60px_rgba(39,41,62,0.22)]"
        >
          {/* Multi-scene animated photographic backdrop + Ken Burns + scroll parallax */}
          <motion.div
            style={{ y: heroParallaxY }}
            className="pointer-events-none absolute -inset-6"
          >
            <AnimatePresence mode="sync">
              <motion.img
                key={HERO_GALLERY[heroSceneIdx].src}
                src={HERO_GALLERY[heroSceneIdx].src}
                alt={HERO_GALLERY[heroSceneIdx].alt}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.09 }}
                animate={{ opacity: 0.9, scale: 1.02 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.35, ease: EASE_SOFT }}
                className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center"
              />
            </AnimatePresence>
          </motion.div>

          {/* Voile de lisibilité équilibré + spotlight interactif au survol */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#27293E]/94 via-[#27293E]/74 to-[#27293E]/18" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E] via-transparent to-[#27293E]/48" />
          <motion.div
            aria-hidden="true"
            style={{ background: heroSpotlight }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />

          {/* Halos dynamiques Turquoise & Orange */}
          <div
            aria-hidden="true"
            className="animate-orb-drift pointer-events-none absolute -top-24 right-12 h-[420px] w-[420px] rounded-full bg-[#14B4AC]/22 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="animate-orb-drift-reverse pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-[#EE5A28]/18 blur-3xl"
          />

          {/* Ligne signature des 3 couleurs en haut de la bannière */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#27293E] via-[#14B4AC] to-[#EE5A28] z-20"
          />

          {/* Barre d'annonce des rentrées */}
          <div className="relative z-10 w-full">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8">
              <motion.div
                initial={{ y: -8 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, ease: EASE_SOFT }}
                className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3.5 text-xs sm:text-[13.5px] font-medium text-[#7FE5DF]"
              >
                <span>{SCHOOL_INFO.announcement}</span>
                <span className="hidden md:inline-block text-white/80 tabular-nums">
                  Cité Descartes · {SCHOOL_INFO.phonesShort}
                </span>
              </motion.div>
            </div>
          </div>

          {/* Contenu principal + Galerie interactive vivante à droite */}
          <div className="relative z-10 w-full">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 pt-10 pb-20 lg:pt-14 lg:pb-24 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
              <motion.div
                initial={{ y: 14 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.55, ease: EASE_SOFT }}
                className="max-w-3xl"
              >
                <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium tracking-wide text-[#7FE5DF]">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, ease: EASE_SOFT }}
                    className="h-[2px] w-7 origin-left bg-[#EE5A28]"
                    aria-hidden="true"
                  />
                  <span>École spécialisée en business et management — MARNE LA VALLÉE BTS</span>
                </div>
                <h1 className="mt-3.5 font-display text-[clamp(2.4rem,4.9vw,3.9rem)] font-bold leading-[1.07] tracking-tight text-white">
                  MARNE LA VALLÉE BTS
                </h1>
                <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.72] text-white/92 max-w-2xl">
                  MARNE LA VALLÉE BTS est un établissement d’enseignement supérieur spécialisé dans la préparation aux BTS des métiers du business, du management et du digital. Nous formons une nouvelle génération de techniciens supérieurs compétents, ambitieux et immédiatement opérationnels dès l’obtention de leur diplôme Bac+2.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onNavigate('candidater', { tab: 'post-bac' })}
                    className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-xl bg-[#EE5A28] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_32px_rgba(238,90,40,0.38)] transition-colors duration-200 hover:bg-[#D84B1D] whitespace-nowrap cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                    <span className="relative z-10">Je candidate maintenant</span>
                    <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      document.getElementById('formations')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-[#14B4AC]/70 bg-[#27293E]/70 backdrop-blur-md px-6 py-3.5 text-[14.5px] font-medium text-white transition-all duration-200 hover:bg-[#14B4AC] hover:border-[#14B4AC] hover:shadow-[0_12px_28px_rgba(20,180,172,0.32)] whitespace-nowrap cursor-pointer"
                  >
                    <span>Découvrir nos formations</span>
                  </motion.button>
                </div>
              </motion.div>

              {/* Sélecteur de scènes campus réelles avec barre de progression temporelle */}
              <motion.div
                initial={{ y: 14 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, ease: EASE_SOFT }}
                className="flex flex-col items-start lg:items-end gap-2.5 shrink-0"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={HERO_GALLERY[heroSceneIdx].label}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-2 text-[11.5px] font-semibold tracking-wider text-white/85"
                  >
                    <span className="text-[#FF8C66]">0{heroSceneIdx + 1}.</span>
                    <span>{HERO_GALLERY[heroSceneIdx].label}</span>
                  </motion.div>
                </AnimatePresence>
                <div className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#27293E]/82 backdrop-blur-xl p-2 shadow-2xl">
                  {HERO_GALLERY.map((sc, sIdx) => {
                    const isSel = heroSceneIdx === sIdx;
                    return (
                      <motion.button
                        key={sc.label}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setHeroSceneIdx(sIdx)}
                        aria-label={sc.label}
                        className={`group relative h-14 w-16 sm:h-16 sm:w-20 overflow-hidden rounded-xl transition-all duration-300 cursor-pointer ${
                          isSel
                            ? 'ring-2 ring-[#14B4AC] scale-[1.04]'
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
                          className={`absolute bottom-1.5 left-1.5 right-1.5 text-left text-[10px] font-bold truncate ${
                            isSel ? 'text-[#7FE5DF]' : 'text-white'
                          }`}
                        >
                          0{sIdx + 1}
                        </span>
                        {isSel && (
                          <motion.span
                            key={`progress-${heroSceneIdx}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 6.2, ease: 'linear' }}
                            className="pointer-events-none absolute bottom-0 inset-x-0 h-[2.5px] origin-left bg-[#EE5A28]"
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 4 Cartes Piliers chevauchant élégamment le bas de la bannière pleine section */}
        <div className="relative z-20 -mt-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-4">
            {HOME_PILLARS.map((pillar, idx) => {
              const accents = [
                { num: 'text-[#27293E]', bar: 'bg-[#27293E]', border: 'hover:border-[#27293E]' },
                { num: 'text-[#0D8A84]', bar: 'bg-[#14B4AC]', border: 'hover:border-[#14B4AC]' },
                { num: 'text-[#EE5A28]', bar: 'bg-[#EE5A28]', border: 'hover:border-[#EE5A28]' },
                { num: 'text-[#0D8A84]', bar: 'bg-[#14B4AC]', border: 'hover:border-[#14B4AC]' },
              ][idx % 4];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ y: 12 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_SOFT }}
                  whileHover={{ y: -6, transition: { duration: 0.2, ease: EASE_SOFT } }}
                  className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_14px_34px_rgba(39,41,62,0.08)] hover:shadow-[0_22px_46px_rgba(39,41,62,0.14)] transition-colors duration-200 ${accents.border}`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 inset-x-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${accents.bar}`}
                  />
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold tabular-nums transition-transform duration-200 group-hover:scale-110 ${accents.num}`}>
                      0{idx + 1}.
                    </span>
                    <span
                      className={`h-1 w-7 rounded-full transition-all duration-300 group-hover:w-11 ${accents.bar}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-3 font-display text-[17px] font-bold leading-snug text-[#27293E] first-letter:uppercase">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4A5968]">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. À PROPOS DE MARNE LA VALLÉE BTS + ACCESSIBILITÉ (Composition photo double plan + parallaxe) */}
      <section ref={aboutRef} className="py-16 lg:py-24 bg-white border-t border-slate-200/70">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[430px] rounded-2xl overflow-hidden border border-slate-200/80 bg-[#27293E] shadow-[0_18px_42px_rgba(39,41,62,0.1)] group">
              <img
                src={IMAGES.campusChamps}
                alt="Campus de Champs-sur-Marne à la Cité Descartes"
                referrerPolicy="no-referrer"
                className="h-full w-full lg:h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E]/90 via-[#27293E]/20 to-transparent" />
              <div className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t border-r border-[#14B4AC]/80 transition-transform duration-300 group-hover:scale-125" />

              {/* Photo secondaire incrustée avec parallaxe au scroll et flottement doux */}
              <motion.div
                style={{ y: floatingPhotoY }}
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ duration: 0.25, ease: EASE_SOFT }}
                className="animate-float-gentle hidden sm:block absolute top-5 left-5 w-44 overflow-hidden rounded-xl border border-white/25 bg-[#27293E] shadow-[0_18px_36px_rgba(0,0,0,0.4)]"
              >
                <div className="h-24 w-full overflow-hidden">
                  <img
                    src={STUDIO_SCENES.bibliotheque}
                    alt="Espace de travail étudiant MARNE LA VALLÉE BTS"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="px-3 py-2 text-[11px] font-semibold text-[#7FE5DF]">
                  Vie étudiante · Cité Descartes
                </div>
              </motion.div>

              <div className="absolute bottom-5 left-5 right-5 text-white transition-transform duration-300 group-hover:-translate-y-1">
                <div className="h-0.5 w-10 bg-[#EE5A28] mb-2 transition-all duration-300 group-hover:w-16" aria-hidden="true" />
                <div className="text-xs font-medium text-[#7FE5DF]">Cité Descartes · Île-de-France</div>
                <div className="mt-0.5 font-display text-lg font-bold">
                  14 Rue Albert Einstein, 77420 Champs-sur-Marne
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#EE5A28]">
                  <span className="h-[2px] w-6 bg-[#EE5A28]" aria-hidden="true" />
                  <span>À PROPOS de marne la vallée bts</span>
                </div>
                <h2 className="mt-3 font-display text-3xl lg:text-[38px] font-bold leading-[1.18] text-[#27293E]">
                  Bienvenue chez MARNE LA VALLÉE BTS, former les leaders de demain.
                </h2>
                <p className="mt-5 text-[16px] leading-[1.75] text-[#3B4E63]">
                  Dans un environnement académique moderne et exigeant, MARNE LA VALLÉE BTS propose des formations BTS adaptées aux réalités du marché, combinant excellence pédagogique, approche pratique et ouverture sur le monde professionnel. Notre mission : former des profils qualifiés de niveau Bac+2, capables de répondre immédiatement aux besoins des entreprises dans les domaines du commerce, de la gestion et du management.
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('presentation')}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#27293E] hover:text-[#EE5A28] transition-colors cursor-pointer"
                  >
                    <span>Découvrir la présentation de l’école</span>
                    <ArrowRight className="h-4 w-4 text-[#EE5A28] transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EASE_SOFT }}
                className="mt-8 rounded-2xl border border-[#14B4AC]/35 bg-[#EEF8F7] p-6 lg:p-7 shadow-[0_10px_28px_rgba(39,41,62,0.04)] hover:border-[#14B4AC] transition-colors"
              >
                <h3 className="font-display text-lg font-bold text-[#27293E]">
                  Tous nos campus sont accessibles aux personnes en situation de handicap
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#4A5968]">
                  Tous les campus MARNE LA VALLÉE BTS sont accessibles aux personnes en situation de handicap, afin de garantir un environnement d’apprentissage inclusif et adapté à chacun.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('espace-info')}
                  className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D8A84] hover:text-[#EE5A28] transition-colors cursor-pointer"
                >
                  <span>Plus d'infos</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPTEUR DE CHIFFRES CLÉS */}
      <section className="py-12 lg:py-16 bg-[#27293E] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="animate-orb-drift pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-[#14B4AC]/22 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-orb-drift-reverse pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-[#EE5A28]/20 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {KEY_FIGURES.map((fig, idx) => {
              const figStyles = [
                { num: 'text-[#14B4AC]', bar: 'bg-[#14B4AC]' },
                { num: 'text-[#7FE5DF]', bar: 'bg-[#7FE5DF]' },
                { num: 'text-[#FF8C66]', bar: 'bg-[#EE5A28]' },
                { num: 'text-[#14B4AC]', bar: 'bg-[#14B4AC]' },
              ][idx % 4];
              return (
                <motion.div
                  key={fig.label}
                  whileHover={{ y: -5, scale: 1.015 }}
                  transition={{ duration: 0.2, ease: EASE_SOFT }}
                  className="group relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.06] backdrop-blur-sm p-6 lg:p-7 hover:border-white/30 hover:bg-white/[0.1] transition-colors"
                >
                  <div className={`absolute top-0 left-0 right-0 h-[3px] transition-transform duration-300 origin-left group-hover:scale-x-105 ${figStyles.bar}`} />
                  <div className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white">
                    <span className={figStyles.num}>
                      <AnimatedCounter
                        target={fig.target}
                        prefix={fig.prefix}
                        suffix={fig.suffix}
                      />
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">{fig.label}</div>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">{fig.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. NOS OBJECTIFS & NOTRE MISSION */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200/70">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: EASE_SOFT }}
              className="relative overflow-hidden rounded-2xl bg-[#FFF6F3] border border-[#EE5A28]/25 p-8 lg:p-10 shadow-sm"
            >
              <div className="absolute top-0 inset-x-0 h-[3px] bg-[#EE5A28]" aria-hidden="true" />
              <div className="text-xs font-semibold tracking-wider text-[#D84B1D]">
                NOS OBJECTIFS
              </div>
              <h2 className="mt-3 font-display text-2xl lg:text-[28px] font-bold text-[#27293E] leading-snug">
                Réussite aux examens
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3B4E63]">
                Réussite aux examens : préparer chaque étudiant dans les meilleures conditions pour l’obtention de son BTS. Un suivi rigoureux et personnalisé garantit les meilleurs résultats possibles.
              </p>
            </motion.article>

            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: EASE_SOFT }}
              className="relative overflow-hidden rounded-2xl bg-[#EEF8F7] border border-[#14B4AC]/30 p-8 lg:p-10 shadow-sm"
            >
              <div className="absolute top-0 inset-x-0 h-[3px] bg-[#14B4AC]" aria-hidden="true" />
              <div className="text-xs font-semibold tracking-wider text-[#0D8A84]">
                NOTRE MISSION
              </div>
              <h2 className="mt-3 font-display text-2xl lg:text-[28px] font-bold text-[#27293E] leading-snug">
                Former des techniciens supérieurs compétents
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3B4E63]">
                Former des techniciens supérieurs compétents et immédiatement opérationnels dans les métiers du business, du management et du digital.
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 5. LOGOS DE PARTENAIRES */}
      <section className="py-12 lg:py-14 bg-[#F8F9FC] overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold tracking-wider text-[#0D8A84]">
              NOS PARTENAIRES &amp; ÉCOSYSTÈME
            </div>
            <h2 className="mt-1.5 font-display text-2xl lg:text-[28px] font-bold text-[#27293E]">
              Ils font vivre l’écosystème Cité Descartes &amp; l’alternance
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('entreprises', { tab: 'offre' })}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#EE5A28] hover:text-[#27293E] transition-colors cursor-pointer"
          >
            <span>Devenir entreprise partenaire</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#F8F9FC] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#F8F9FC] to-transparent" />
          <div className="flex w-max animate-marquee gap-4 px-4">
            {[...PARTNERS, ...PARTNERS].map((partner, index) => {
              const badgeColors = ['bg-[#27293E]', 'bg-[#14B4AC]', 'bg-[#EE5A28]'];
              return (
                <div
                  key={`${partner.name}-${index}`}
                  className="group flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-white px-6 py-4 min-w-[250px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#14B4AC] hover:shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3 ${
                      badgeColors[index % 3]
                    }`}
                  >
                    {partner.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-[#27293E] truncate">
                      {partner.name}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">{partner.sector}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. NOS FORMATIONS — 3 Filières phares aux 3 palettes (#27293E · #0E9B94 · #EE5A28) */}
      <section id="formations" className="py-16 lg:py-24 bg-white border-y border-slate-200/70">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0D8A84]">
                <span className="h-[2px] w-6 bg-[#14B4AC]" aria-hidden="true" />
                <span>NOS FORMATIONS</span>
              </div>
              <h2 className="mt-3 font-display text-3xl lg:text-[40px] font-bold leading-[1.16] text-[#27293E]">
                Obtenez un Diplôme d'État reconnu par l'État
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#3B4E63]">
                Découvrez des formations BTS adaptées aux exigences du marché et orientées vers l’emploi. Bénéficiez d’un enseignement alliant théorie, pratique et immersion professionnelle. Obtenez un diplôme d’État reconnu, véritable tremplin vers l’emploi ou la poursuite d’études.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tarifs')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#27293E] bg-white px-5 py-3 text-sm font-semibold text-[#27293E] hover:bg-[#27293E] hover:text-white transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
            >
              <span>Tarifs et financements</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {HEADLINE_FILIERES.map((filiere, idx) => {
              const cardTheme = [
                {
                  bg: 'bg-[#27293E]',
                  btn: 'text-[#7FE5DF] hover:text-white border-white/15',
                },
                {
                  bg: 'bg-[#0E9B94]',
                  btn: 'text-white hover:text-[#27293E] border-white/25',
                },
                {
                  bg: 'bg-[#D84B1D]',
                  btn: 'text-white hover:text-[#27293E] border-white/25',
                },
              ][idx % 3];

              return (
                <motion.article
                  key={filiere.id}
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ duration: 0.25, ease: EASE_SOFT }}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl ${cardTheme.bg} text-white shadow-[0_18px_40px_rgba(39,41,62,0.12)] hover:shadow-[0_28px_58px_rgba(39,41,62,0.22)]`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#27293E]">
                    <img
                      src={filiere.image}
                      alt={filiere.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 lg:p-8">
                    <div>
                      <h3 className="font-display text-xl lg:text-[22px] font-bold text-white leading-snug">
                        {filiere.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-white/95">
                        {filiere.exactDescription}
                      </p>
                    </div>
                    <div className={`mt-6 pt-4 border-t ${cardTheme.btn}`}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory(filiere.category);
                          document
                            .getElementById('catalogue-bts')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <span>en savoir plus</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. NOS PROGRAMMES BTS — Pleine section pleine largeur avec onglets animés et cartes interactives */}
      <section
        id="catalogue-bts"
        className="py-16 lg:py-22 bg-white border-b border-slate-200/70 overflow-hidden"
      >
        <div className="w-full px-3 sm:px-6 lg:px-10 mb-8">
          <div className="mb-6">
            <h3 className="font-display text-2xl lg:text-[34px] font-bold text-[#27293E]">
              Nos programmes BTS · Bac+2
            </h3>
            <p className="mt-1.5 text-sm sm:text-[15px] text-[#4A5968]">
              Filtrez par secteur d’activité ou parcourez nos 16 diplômes d’État enregistrés au RNCP.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#EDF2F6] rounded-xl w-fit">
            {['Tous', ...BTS_CATEGORIES].map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    active ? 'text-white' : 'text-slate-600 hover:text-[#27293E]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="bts-cat-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#27293E] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative w-full px-3 sm:px-6 lg:px-10">
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => scrollSlider('left')}
            aria-label="Programmes précédents"
            className="absolute top-1/2 left-3 sm:left-6 -translate-y-1/2 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-[#27293E] shadow-[0_10px_28px_rgba(39,41,62,0.18)] hover:bg-[#14B4AC] hover:border-[#14B4AC] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.button>

          <div
            ref={sliderRef}
            className="flex gap-5 overflow-x-auto pb-4 pt-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <AnimatePresence mode="popLayout">
              {filteredPrograms.map((prog) => (
                <motion.button
                  layout
                  key={prog.id}
                  type="button"
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  whileHover={{ y: -8 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.28, ease: EASE_SOFT }}
                  onClick={() => onNavigate('bts-detail', { bts: prog })}
                  className="group snap-start shrink-0 relative w-[84%] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)] h-[340px] sm:h-[380px] lg:h-[410px] rounded-2xl overflow-hidden text-left bg-[#27293E] ring-1 ring-slate-900/10 shadow-[0_16px_34px_rgba(39,41,62,0.14)] hover:ring-2 hover:ring-[#14B4AC] hover:shadow-[0_26px_54px_rgba(20,180,172,0.26)] cursor-pointer"
                >
                  <img
                    src={getProgramCardImage(prog)}
                    alt={prog.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-112"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/18 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#27293E]/30 via-transparent to-[#27293E]/70" />
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-[#27293E]/82 via-[#14B4AC]/14 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-lg bg-white/95 backdrop-blur-sm px-3 py-1.5 text-[11.5px] font-semibold text-[#27293E] shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5">
                      Bac+2
                    </span>
                    <span className="rounded-lg bg-white/95 backdrop-blur-sm px-3 py-1.5 text-[11.5px] font-semibold text-[#0D8A84] shadow-sm tabular-nums transition-transform duration-200 group-hover:-translate-y-0.5">
                      {prog.rncp}
                    </span>
                  </div>

                  {/* Support titre : orange par défaut, noir indigo + filet turquoise au survol */}
                  <div className="absolute inset-x-3.5 bottom-3.5 overflow-hidden rounded-xl bg-[#EE5A28] px-4 sm:px-5 py-4 flex items-center justify-between gap-3 transition-all duration-300 ease-out group-hover:bg-[#27293E] group-hover:shadow-[0_14px_30px_rgba(39,41,62,0.45)]">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#14B4AC] via-[#7FE5DF] to-[#14B4AC] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-white/95 truncate">
                        {prog.category}
                      </div>
                      <h4 className="mt-1 font-display text-[17px] sm:text-[18px] font-bold leading-snug text-white line-clamp-2">
                        {prog.shortTitle}
                      </h4>
                      <div className="max-h-0 overflow-hidden opacity-0 group-hover:max-h-5 group-hover:opacity-100 group-hover:mt-1.5 transition-all duration-300 text-[11.5px] font-semibold text-[#7FE5DF]">
                        Découvrir le programme
                      </div>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/18 text-white transition-all duration-300 group-hover:bg-[#14B4AC] group-hover:text-[#27293E] group-hover:scale-108">
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => scrollSlider('right')}
            aria-label="Programmes suivants"
            className="absolute top-1/2 right-3 sm:right-6 -translate-y-1/2 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-[#27293E] shadow-[0_10px_28px_rgba(39,41,62,0.18)] hover:bg-[#14B4AC] hover:border-[#14B4AC] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        </div>
      </section>

      {/* 8. NOTRE ÉCOLE — 3 piliers aux couleurs #27293E / #14B4AC / #EE5A28 */}
      <section className="py-16 lg:py-24 bg-[#F8F9FC]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="text-xs font-semibold tracking-wider text-[#EE5A28]">
                NOTRE ÉCOLE
              </div>
              <h2 className="mt-3 font-display text-3xl lg:text-[36px] font-bold leading-tight text-[#27293E]">
                Pourquoi préparer votre BTS chez MARNE LA VALLÉE BTS ?
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#3B4E63]">
                Choisir MARNE LA VALLÉE BTS, c’est bénéficier d’une préparation au BTS de qualité, d’un enseignement ancré dans la pratique professionnelle, d’un accompagnement personnalisé et de réelles opportunités d’insertion dans le monde du business, du management et du digital.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('outils-pedagogiques')}
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#27293E] hover:border-[#14B4AC] hover:text-[#0D8A84] transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
            >
              <span>Outils et méthodes pédagogiques</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.22, ease: EASE_SOFT }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 transition-colors duration-200 hover:border-[#27293E] shadow-[0_10px_28px_rgba(39,41,62,0.04)] hover:shadow-[0_18px_40px_rgba(39,41,62,0.1)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[3px] origin-left scale-x-0 bg-[#27293E] transition-transform duration-300 group-hover:scale-x-100"
              />
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#27293E] text-white mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#27293E]">
                Stage et alternance
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A5968]">
                L’école accompagne activement ses étudiants dans la recherche de stages et de contrats d’alternance. Nos partenariats avec les entreprises facilitent votre intégration professionnelle dès la formation.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.22, ease: EASE_SOFT }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 transition-colors duration-200 hover:border-[#14B4AC] shadow-[0_10px_28px_rgba(39,41,62,0.04)] hover:shadow-[0_18px_40px_rgba(20,180,172,0.14)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[3px] origin-left scale-x-0 bg-[#14B4AC] transition-transform duration-300 group-hover:scale-x-100"
              />
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14B4AC] text-white mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#27293E]">
                Notre ambition
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A5968]">
                Faire de MARNE LA VALLÉE BTS une référence de la préparation aux BTS en Île-de-France, avec des formations reconnues et un accompagnement de qualité vers l’emploi.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.22, ease: EASE_SOFT }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 transition-colors duration-200 hover:border-[#EE5A28] shadow-[0_10px_28px_rgba(39,41,62,0.04)] hover:shadow-[0_18px_40px_rgba(238,90,40,0.14)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[3px] origin-left scale-x-0 bg-[#EE5A28] transition-transform duration-300 group-hover:scale-x-100"
              />
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EE5A28] text-white mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#27293E]">
                Accessibilité et inclusion
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A5968]">
                Nos évaluations s’adaptent aux situations de handicap. Attribution de tiers-temps pour passer les épreuves sur demande et sur justificatif médical.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 9. NOS CAMPUS — Hub Architectural Futuriste & Interactif */}
      <section
        id="campus"
        className="relative overflow-hidden py-20 lg:py-28 bg-[#27293E] text-white border-t border-white/10"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
          <div className="animate-orb-drift absolute -top-32 right-0 h-[440px] w-[440px] rounded-full bg-[#14B4AC]/18 blur-3xl" />
          <div className="animate-orb-drift-reverse absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#EE5A28]/16 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#14B4AC]/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#7FE5DF]">
                <span className="h-[2px] w-7 bg-[#14B4AC]" />
                <span>NOS CAMPUS</span>
              </div>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.14] text-white">
                Étudiez au cœur de la Cité Descartes ou depuis notre Campus à Distance
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-relaxed text-white/80">
                MARNE LA VALLÉE BTS est un établissement d’enseignement supérieur spécialisé dans les formations BTS (Brevet de Technicien Supérieur), accessibles après le baccalauréat et reconnues par l’État.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-5 sm:gap-8 shrink-0 lg:pb-1">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#7FE5DF] tabular-nums">
                  <AnimatedCounter target={120} suffix=" ha" />
                </div>
                <div className="mt-1 text-xs text-white/70">Cité Descartes</div>
              </div>
              <div className="border-l border-white/15 pl-5 sm:pl-8">
                <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  <AnimatedCounter target={17000} />
                </div>
                <div className="mt-1 text-xs text-white/70">Étudiants sur le pôle</div>
              </div>
              <div className="border-l border-white/15 pl-5 sm:pl-8">
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#FF8C66] tabular-nums">
                  <AnimatedCounter target={500} prefix="+" />
                </div>
                <div className="mt-1 text-xs text-white/70">Entreprises partenaires</div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Campus 1 : Champs-sur-Marne / Noisiel (Cité Descartes) */}
            <article className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-[0_28px_70px_rgba(0,0,0,0.3)]">
              <div>
                <div className="relative h-[280px] sm:h-[340px] w-full overflow-hidden bg-[#1D1F30]">
                  <AnimatePresence mode="sync">
                    {[
                      {
                        label: 'Campus & Architecture',
                        src: IMAGES.campusChamps,
                        alt: 'Campus de Champs-sur-Marne à la Cité Descartes',
                      },
                      {
                        label: 'Vie étudiante & Projets',
                        src: STUDIO_SCENES.atelier,
                        alt: 'Étudiants en formation et projets collaboratifs à Marne-la-Vallée',
                      },
                      {
                        label: 'Labos Tech & Innovation',
                        src: STUDIO_SCENES.cyberLab,
                        alt: 'Espaces numériques et filière technologie à la Cité Descartes',
                      },
                    ]
                      .filter((_, sIdx) => sIdx === campusGalleryIdx)
                      .map((scene) => (
                        <motion.img
                          key={scene.label}
                          src={scene.src}
                          alt={scene.alt}
                          referrerPolicy="no-referrer"
                          initial={{ opacity: 0, scale: 1.07 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.65, ease: EASE_SOFT }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ))}
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E] via-[#27293E]/30 to-transparent" />
                  <div className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t border-l border-[#14B4AC]/70" />
                  <div className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t border-r border-[#14B4AC]/70" />

                  <div className="absolute top-4 right-4 z-10 hidden sm:flex items-center gap-1 rounded-xl border border-white/15 bg-[#27293E]/75 backdrop-blur-md p-1">
                    {['Campus', 'Vie étudiante', 'Labos Tech'].map((tabLabel, sIdx) => {
                      const active = campusGalleryIdx === sIdx;
                      return (
                        <button
                          key={tabLabel}
                          type="button"
                          onClick={() => setCampusGalleryIdx(sIdx)}
                          className={`relative px-3 py-1.5 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer ${
                            active ? 'text-[#27293E]' : 'text-white/80 hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="campus-scene-tab"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-lg bg-[#14B4AC]"
                            />
                          )}
                          <span className="relative z-10">{tabLabel}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="absolute bottom-5 left-6 right-6">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#7FE5DF]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#14B4AC]" />
                        <span>Campus de Champs-sur-Marne · Cité Descartes</span>
                      </span>
                      <span aria-hidden="true" className="text-white/30">
                        ·
                      </span>
                      <span className="text-white/80 tabular-nums">{SCHOOL_INFO.address}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-[26px] font-bold text-white">
                      Campus de paris Marne la vallé (Noisiel)
                    </h3>
                  </div>
                </div>

                <div className="flex sm:hidden items-center gap-1.5 px-6 pt-4">
                  {['Campus', 'Vie étudiante', 'Labos Tech'].map((tabLabel, sIdx) => (
                    <button
                      key={tabLabel}
                      type="button"
                      onClick={() => setCampusGalleryIdx(sIdx)}
                      className={`px-3 py-1.5 text-[11px] font-semibold rounded-lg transition-all cursor-pointer ${
                        campusGalleryIdx === sIdx
                          ? 'bg-[#14B4AC] text-[#27293E]'
                          : 'bg-white/10 text-white/80'
                      }`}
                    >
                      {tabLabel}
                    </button>
                  ))}
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <p className="text-[15px] leading-[1.7] text-white/90">
                    Notre campus se situe au cœur de Cité Descartes, à Marne la vallée, dans les anciens locaux du CFA Descartes. Cette localisation permet aux étudiants d’allier tranquillité et proximité des opportunités professionnelles de l’Île-de-France.
                  </p>
                  <p className="text-sm leading-relaxed text-white/75">
                    Située à cheval sur Champs-sur-Marne et Noisy-le-Grand, la Cité Descartes s’étend sur plus de 120 hectares et rassemble environ 17 000 étudiants, plus de 500 entreprises partenaires ainsi que l’incubateur Descartes. Tous nos campus sont accessibles aux personnes en situation de handicap.
                  </p>

                  <div className="pt-4 border-t border-white/12">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7FE5DF]">
                        <Compass className="h-3.5 w-3.5" />
                        <span>Itinéraires d’accès directs</span>
                      </span>
                      <span className="text-[11px] text-white/60">Cliquez pour afficher le détail</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {[
                        {
                          mode: 'RER A',
                          short: 'Noisy-Champs',
                          detail: 'RER A. Gare de Noisy-Champs (sortie 3 – Cité Descartes)',
                          icon: Train,
                        },
                        {
                          mode: 'Bus',
                          short: 'Lignes 312 · 313',
                          detail: 'Bus. Lignes 312 et 313 ( Arrêt Einstein-Galilée).',
                          icon: Bus,
                        },
                        {
                          mode: 'Route A4',
                          short: 'Sortie n° 10',
                          detail: 'Route. Autoroute A4, sortie n° 10 (Champs-sur-Marne – Cité Descartes).',
                          icon: Car,
                        },
                      ].map((tr, tIdx) => {
                        const Icon = tr.icon;
                        const active = activeTransportIdx === tIdx;
                        return (
                          <motion.button
                            key={tr.mode}
                            type="button"
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setActiveTransportIdx(tIdx)}
                            className={`relative flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                              active
                                ? 'border-[#14B4AC] bg-[#14B4AC]/18 text-white'
                                : 'border-white/12 bg-white/[0.04] text-white/75 hover:bg-white/[0.09] hover:text-white'
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? 'text-[#7FE5DF]' : 'text-white/60'
                              }`}
                            />
                            <div className="min-w-0">
                              <div className="text-xs font-bold leading-tight">{tr.mode}</div>
                              <div className="text-[11px] text-white/65 truncate">{tr.short}</div>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>

                    <div className="mt-2.5 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-white/90">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeTransportIdx}
                          initial={{ opacity: 0, x: 8 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -8 }}
                          transition={{ duration: 0.2, ease: EASE_SOFT }}
                        >
                          {[
                            'RER A. Gare de Noisy-Champs (sortie 3 – Cité Descartes)',
                            'Bus. Lignes 312 et 313 ( Arrêt Einstein-Galilée).',
                            'Route. Autoroute A4, sortie n° 10 (Champs-sur-Marne – Cité Descartes).',
                          ][activeTransportIdx]}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('campus-champs')}
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#14B4AC] px-5 py-3 text-xs font-bold text-[#27293E] hover:bg-[#7FE5DF] transition-colors cursor-pointer"
                >
                  <Building2 className="h-4 w-4" />
                  <span>Découvrir le campus de Champs-sur-Marne</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-3 text-xs font-semibold text-white hover:border-[#14B4AC] hover:text-[#7FE5DF] transition-colors cursor-pointer"
                >
                  <span>Accès &amp; horaires</span>
                </button>
              </div>
            </article>

            {/* Campus 2 : Notre Campus à Distance */}
            <article className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-3xl border border-[#14B4AC]/35 bg-gradient-to-b from-[#14B4AC]/14 via-white/[0.06] to-white/[0.03] backdrop-blur-xl shadow-[0_28px_70px_rgba(0,0,0,0.28)]">
              <div>
                <div className="relative h-[240px] sm:h-[260px] w-full overflow-hidden bg-[#1D1F30]">
                  <img
                    src={IMAGES.campusDistance}
                    alt="Étudiante suivant son BTS sur le Campus à Distance MARNE LA VALLÉE BTS"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E] via-[#27293E]/35 to-transparent" />
                  <div className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t border-l border-[#EE5A28]/80" />
                  <div className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t border-r border-[#EE5A28]/80" />

                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7FE5DF]">
                      <Globe className="h-3.5 w-3.5 text-[#14B4AC]" />
                      <span>E-learning &amp; Supports postaux</span>
                    </div>
                    <h3 className="mt-1 font-display text-2xl sm:text-[26px] font-bold">
                      Notre Campus à Distance
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-5">
                  <p className="text-[15px] leading-[1.7] text-white/90">
                    Une fois inscrit à MARNE LA VALLÉE BTS, vous recevrez par la Poste vos premiers supports de cours ainsi que tous les conseils nécessaires pour organiser votre étude. Chaque devoir renvoyé est corrigé et annoté par vos professeurs pour progresser et consolider vos connaissances.
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-white/12">
                    {[
                      {
                        step: '01',
                        title: 'Supports papier & plateforme numérique',
                        text: 'Envoi postal des premiers supports de cours sur papier et accès numérique permanent',
                        icon: MailCheck,
                        accent: 'text-[#FF8C66]',
                      },
                      {
                        step: '02',
                        title: 'Accompagnement par professeur référent',
                        text: 'Soutien continu de votre professeur référent par mail, téléphone, webcam et espace apprenant',
                        icon: GraduationCap,
                        accent: 'text-[#7FE5DF]',
                      },
                      {
                        step: '03',
                        title: 'Espace apprenant connecté 24h/24',
                        text: 'Suivi continu de vos devoirs corrigés, annotés et ressources de révision en ligne',
                        icon: Laptop,
                        accent: 'text-[#7FE5DF]',
                      },
                    ].map((item, idx) => {
                      const Icon = item.icon;
                      const isActive = activeDistanceStep === idx;
                      return (
                        <button
                          key={item.step}
                          type="button"
                          onClick={() => setActiveDistanceStep(idx)}
                          className={`w-full flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#14B4AC]/60 bg-white/[0.11]'
                              : 'border-white/10 bg-white/[0.04] hover:bg-white/[0.08]'
                          }`}
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#27293E] border border-white/15">
                            <Icon className={`h-4 w-4 ${item.accent}`} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] font-bold text-[#7FE5DF] tabular-nums">
                                {item.step}.
                              </span>
                              <span className="text-xs font-bold text-white">{item.title}</span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-white/75">{item.text}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('campus-distance')}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#EE5A28] px-5 py-3 text-xs font-semibold text-white hover:bg-[#D84B1D] transition-colors cursor-pointer shadow-[0_12px_28px_rgba(238,90,40,0.3)]"
                >
                  <span>Découvrir notre Campus à Distance</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 10. STATUT ÉTUDIANT, FORMATION INITIALE vs ALTERNANCE & VISA */}
      <section className="py-16 lg:py-24 bg-white border-y border-slate-200/70">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-semibold tracking-wider text-[#0D8A84]">
                VIE ÉTUDIANTE &amp; STATUT
              </div>
              <h2 className="mt-2 font-display text-3xl lg:text-[34px] font-bold leading-snug text-[#27293E]">
                Statut Étudiant, Certificat de scolarité, Carte étudiant
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#3B4E63]">
                L’inscription en BTS chez MARNE LA VALLÉE BTS vous confère le statut d’étudiant et vous donne droit à un certificat de scolarité ainsi qu’à une carte d’étudiant valable durant toute l’année académique. Ce statut ouvre l’accès à de nombreux avantages et réductions : transports, cinéma, restauration, bibliothèques, activités sportives, hébergement CROUS et bien d’autres services facilitant votre vie étudiante et votre épanouissement personnel.
              </p>

              <div className="mt-8">
                <div className="inline-flex p-1 bg-[#EDF2F6] rounded-xl mb-5">
                  <button
                    type="button"
                    onClick={() => setStudyModePreview('alternance')}
                    className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      studyModePreview === 'alternance'
                        ? 'text-white'
                        : 'text-slate-600 hover:text-[#27293E]'
                    }`}
                  >
                    {studyModePreview === 'alternance' && (
                      <motion.span
                        layoutId="study-mode-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-[#27293E] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">Formation en Alternance</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudyModePreview('initial')}
                    className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      studyModePreview === 'initial'
                        ? 'text-white'
                        : 'text-slate-600 hover:text-[#27293E]'
                    }`}
                  >
                    {studyModePreview === 'initial' && (
                      <motion.span
                        layoutId="study-mode-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-[#14B4AC] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">Formation Initiale</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    className={`rounded-2xl border p-6 transition-all flex flex-col justify-between ${
                      studyModePreview === 'initial'
                        ? 'border-[#14B4AC] bg-[#EEF8F7]'
                        : 'border-slate-200/80 bg-[#F8F9FC]'
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#27293E]">
                        Formation Initiale
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A5968]">
                        Pour les lycéens et étudiants souhaitant intégrer un BTS directement après le Bac. Déclaration auprès des rectorats compétents de la région Île-de-France.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('candidater', { tab: 'post-bac' })}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D8A84] hover:text-[#EE5A28] cursor-pointer"
                    >
                      <span>Admissions Post-BAC</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div
                    className={`rounded-2xl border p-6 transition-all flex flex-col justify-between ${
                      studyModePreview === 'alternance'
                        ? 'border-[#14B4AC] bg-[#EEF8F7]'
                        : 'border-slate-200/80 bg-[#F8F9FC]'
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#27293E]">
                        Formation en Alternance
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A5968]">
                        Pour les étudiants souhaitant préparer leur BTS tout en travaillant en entreprise. Un rythme idéal pour acquérir de l’expérience tout en étant rémunéré. Numéro de déclaration d’activité délivré par le DREETS Île-de-France.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('alternance', { tab: 'guide' })}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D8A84] hover:text-[#EE5A28] cursor-pointer"
                    >
                      <span>Découvrir l’alternance</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="group rounded-2xl overflow-hidden border border-slate-200/80 bg-[#F8F9FC] shadow-sm">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={IMAGES.alternance}
                    alt="Étudiant préparant un Diplôme d’État chez MARNE LA VALLÉE BTS"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <h3 className="font-display text-xl font-bold text-[#27293E]">
                    Obtenez votre visa et préparer un Diplôme d’État
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#4A5968]">
                    Le statut d’étudiant facilite l’accès aux démarches administratives pour les étudiants étrangers, notamment l’obtention d’un visa long séjour pour étudier en France ou le renouvellement de leur titre de séjour. Ce statut vous permet de suivre votre formation dans un cadre légal tout en préparant un diplôme reconnu par l’État.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('candidater', { tab: 'hors-france' })}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#EE5A28] hover:text-[#27293E] transition-colors cursor-pointer"
                  >
                    <span>En savoir plus</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. AVIS GOOGLE */}
      <section className="py-16 lg:py-24 bg-[#F8F9FC]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-semibold tracking-wider text-[#EE5A28]">
                AVIS GOOGLE
              </div>
              <h2 className="mt-2 font-display text-3xl lg:text-[36px] font-bold text-[#27293E]">
                Ce que disent nos étudiants et alternants
              </h2>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white px-5 py-3.5 shadow-sm">
              <div className="flex items-center gap-1 text-[#EE5A28]" aria-label="Note 4,9 sur 5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <div className="text-sm font-bold text-[#27293E] tabular-nums">
                4,9 / 5
              </div>
              <span className="text-xs text-slate-500">· Google</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GOOGLE_REVIEWS.map((review) => (
              <motion.article
                key={review.name}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EASE_SOFT }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-[0_8px_24px_rgba(39,41,62,0.04)] hover:border-[#14B4AC] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#EE5A28]">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-slate-400">{review.date}</span>
                  </div>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-[#3B4E63]">
                    « {review.quote} »
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="font-display text-base font-bold text-[#27293E]">
                    {review.name}
                  </div>
                  <div className="text-xs text-[#0D8A84] font-medium mt-0.5">
                    {review.program} · MARNE LA VALLÉE BTS
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. L'ÉTUDIANT — Les raisons de nous choisir + FAQ */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-[#27293E] text-white border-t border-white/10">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={IMAGES.alternance}
            alt=""
            className="h-full w-full object-cover object-center opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#27293E]/90 via-[#27293E]/72 to-[#27293E]/94" />
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#14B4AC]/18 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#EE5A28]/16 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 space-y-16 lg:space-y-20">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#7FE5DF]">
                  <span className="h-[2px] w-7 bg-[#14B4AC]" />
                  <span>L'ÉTUDIANT</span>
                </div>
                <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[40px] font-bold text-white leading-tight">
                  Les raisons de nous choisir
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('candidater', { tab: 'post-bac' })}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#EE5A28] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#D84B1D] transition-all whitespace-nowrap self-start md:self-auto cursor-pointer shadow-[0_12px_28px_rgba(238,90,40,0.34)]"
              >
                <span>Je candidate maintenant</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {REASONS_TO_CHOOSE.map((reason, idx) => {
                const accentTop = [
                  'bg-[#14B4AC]',
                  'bg-[#EE5A28]',
                  'bg-[#7FE5DF]',
                ][idx % 3];
                const badgeStyle = [
                  'bg-[#14B4AC] text-white shadow-[0_6px_16px_rgba(20,180,172,0.3)]',
                  'bg-[#EE5A28] text-white shadow-[0_6px_16px_rgba(238,90,40,0.3)]',
                  'bg-white/15 text-[#7FE5DF] border border-white/20',
                ][idx % 3];
                return (
                  <motion.div
                    key={reason.title}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_SOFT }}
                    className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md p-7 transition-colors duration-300 hover:bg-white/[0.12] hover:border-white/30"
                  >
                    <div className={`absolute top-0 inset-x-0 h-[3px] ${accentTop}`} />
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${badgeStyle}`}>
                        <Check className="h-4 w-4" />
                      </div>
                      <span className="font-display text-2xl font-bold text-white/20 group-hover:text-white/40 transition-colors">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-[19px] font-bold text-white leading-snug">
                      {reason.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/80 first-letter:uppercase">
                      {reason.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="pt-14 border-t border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#FF8C66]">
                <span className="h-[2px] w-7 bg-[#EE5A28]" />
                <span>FOIRE AUX QUESTIONS</span>
              </div>
              <h2 className="mt-2.5 font-display text-2xl lg:text-3xl font-bold text-white leading-snug">
                Modalités d’admission et vie étudiante
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Retrouvez les réponses essentielles sur les délais d’accès, l’alternance, le statut étudiant et l’accessibilité.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group mt-6 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.07] px-4 py-2.5 text-sm font-semibold text-[#7FE5DF] hover:bg-[#14B4AC] hover:text-white hover:border-[#14B4AC] transition-all cursor-pointer"
              >
                <span>Une question précise ? Contactez-nous</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
            <div className="lg:col-span-8 space-y-3.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border overflow-hidden transition-all duration-200 ${
                      isOpen
                        ? 'border-white bg-white text-[#27293E] shadow-[0_20px_50px_rgba(0,0,0,0.28)]'
                        : 'border-white/15 bg-white/[0.07] backdrop-blur-md hover:bg-white/[0.12] hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className={`flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-[17px] font-bold transition-colors cursor-pointer ${
                        isOpen ? 'text-[#27293E]' : 'text-white hover:text-[#7FE5DF]'
                      }`}
                    >
                      <span>{item.q}</span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isOpen
                            ? 'bg-[#FFF3EF] text-[#EE5A28]'
                            : 'bg-white/10 text-[#7FE5DF]'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease: EASE_SOFT }}
                          className="px-6 pb-5 pt-3 text-[14.5px] leading-relaxed text-[#3B4E63] border-t border-slate-200/80 bg-white"
                        >
                          {item.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 13. DERNIÈRES PUBLICATIONS SUR INSTAGRAM */}
      <section className="py-16 lg:py-20 bg-[#EEF8F7] text-[#27293E] border-t border-[#14B4AC]/20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#EE5A28]">
                <Instagram className="h-4 w-4" />
                <span>@marnelavalleebts</span>
              </div>
              <h2 className="mt-2 font-display text-3xl lg:text-[34px] font-bold text-[#27293E]">
                Nos dernières publications sur Instagram
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPost(INSTAGRAM_POSTS[0])}
              className="group inline-flex items-center gap-2 rounded-xl border border-[#27293E]/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#27293E] hover:bg-[#EE5A28] hover:text-white hover:border-[#EE5A28] transition-colors self-start sm:self-auto cursor-pointer"
            >
              <span>Explorer le fil campus</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INSTAGRAM_POSTS.map((post) => (
              <motion.button
                key={post.id}
                type="button"
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.22, ease: EASE_SOFT }}
                onClick={() => setSelectedPost(post)}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200/80 bg-[#27293E] text-left shadow-[0_12px_28px_rgba(39,41,62,0.09)] hover:shadow-[0_22px_46px_rgba(39,41,62,0.18)] cursor-pointer hover:border-[#14B4AC]"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E]/92 via-[#27293E]/30 to-transparent" />
                <span className="pointer-events-none absolute top-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#27293E]/70 text-white opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <Instagram className="h-4 w-4 text-[#7FE5DF]" />
                </span>
                <div className="absolute bottom-4 left-4 right-4 transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="text-[11px] font-medium text-[#7FE5DF]">{post.date}</div>
                  <div className="mt-1 font-display text-base font-bold text-white leading-snug">
                    {post.title}
                  </div>
                  <p className="mt-1.5 text-xs text-white/80 line-clamp-2">{post.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Instagram Post Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#27293E]/75 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full overflow-hidden rounded-2xl bg-white text-[#27293E] shadow-2xl grid grid-cols-1 sm:grid-cols-2"
            >
              <div className="aspect-square sm:aspect-auto bg-[#27293E]">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0D8A84]">
                      {selectedPost.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPost(null)}
                      aria-label="Fermer la publication"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#27293E] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#27293E]">
                    {selectedPost.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5968]">
                    {selectedPost.caption}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPost(null);
                      onNavigate('candidater', { tab: 'post-bac' });
                    }}
                    className="w-full rounded-xl bg-[#EE5A28] py-2.5 text-xs font-semibold text-white hover:bg-[#D84B1D] transition-colors cursor-pointer"
                  >
                    Je candidate maintenant
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
