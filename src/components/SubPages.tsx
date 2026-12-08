import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Train,
  Bus,
  Car,
  BookOpen,
  Building2,
  GraduationCap,
  ExternalLink,
  FileText,
  CreditCard,
  Briefcase,
} from 'lucide-react';
import {
  BTS_PROGRAMS,
  BtsProgram,
  IMAGES,
  PageId,
  SCHOOL_INFO,
} from '../data/schoolData';
import {
  EXACT_BTS_PAGES,
  EXACT_ESPACE_INFO,
  EXACT_MOYENS_FINANCEMENT_TABLE,
  EXACT_PAGE_BLOCKS,
  EXACT_TARIFS_DISTANCE_TABLE,
  EXACT_TARIFS_SCOLARITE_TABLE,
  ExactBlock,
} from '../data/exactPagesData';

interface SubPageProps {
  page: Exclude<PageId, 'home'>;
  activeBts: BtsProgram;
  activeTab?: string;
  onNavigate: (page: PageId, opts?: { bts?: BtsProgram; tab?: string }) => void;
}

interface PageBannerProps {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  onBack: () => void;
  ctaLabel?: string;
  onCta?: () => void;
  meta?: string;
}

const PageBanner: React.FC<PageBannerProps> = ({
  breadcrumb,
  eyebrow,
  title,
  description,
  image,
  onBack,
  ctaLabel,
  onCta,
  meta,
}) => (
  <div className="bg-[#F8F9FC] pt-3 lg:pt-4">
    <div className="mx-auto max-w-[1360px] px-3 sm:px-6 lg:px-8">
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-[#27293E] min-h-[270px] lg:min-h-[320px] flex flex-col justify-between shadow-[0_24px_60px_rgba(39,41,62,0.18)]"
      >
        <img
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#27293E]/95 via-[#27293E]/85 to-[#27293E]/45" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27293E] via-transparent to-[#27293E]/50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#14B4AC]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-[#DD5350]/18 blur-3xl"
        />

        {/* Breadcrumb bar */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-14 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3.5 text-xs">
            <div className="flex items-center gap-2.5 text-white/75">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 font-semibold text-[#7FE5DF] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Accueil</span>
              </button>
              <span aria-hidden="true" className="text-white/40">
                /
              </span>
              <span className="text-white font-medium">{breadcrumb}</span>
            </div>
            {meta && <span className="text-[#7FE5DF] font-medium tabular-nums">{meta}</span>}
          </div>
        </div>

        {/* Main Banner Title & Description */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-8 lg:py-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold tracking-wider text-[#7FE5DF]">{eyebrow}</div>
            <h1 className="mt-2 font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-white/85 max-w-2xl">
              {description}
            </p>
          </div>
          {ctaLabel && onCta && (
            <button
              type="button"
              onClick={onCta}
              className="inline-flex items-center gap-2 rounded-xl bg-[#DD5350] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_rgba(221,83,80,0.34)] hover:bg-[#C3403D] transition-colors whitespace-nowrap self-start lg:self-end shrink-0 cursor-pointer"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </motion.section>
    </div>
  </div>
);

interface GroupedSection {
  heading: string;
  blocks: ExactBlock[];
}

function groupBlocksByHeading(blocks: ExactBlock[], headingTags: string[] = ['h2']): GroupedSection[] {
  const result: GroupedSection[] = [];
  let current: GroupedSection | null = null;

  for (const block of blocks) {
    if (block.tag === 'h1') continue;
    if (headingTags.includes(block.tag)) {
      if (current) result.push(current);
      current = { heading: block.text, blocks: [] };
    } else {
      if (!current) current = { heading: '', blocks: [] };
      current.blocks.push(block);
    }
  }
  if (current) result.push(current);
  return result;
}

const RenderTextLines: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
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

export const SubPages: React.FC<SubPageProps> = ({
  page,
  activeBts,
  activeTab,
  onNavigate,
}) => {
  // Interactive form states
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    formation: activeBts.title,
    rythme: 'Alternance',
    message: '',
  });

  const [companyForm, setCompanyForm] = useState({
    entreprise: '',
    contact: '',
    email: '',
    poste: '',
    btsCible: activeBts.shortTitle,
    description: '',
  });

  const [paymentOption, setPaymentOption] = useState<string>(activeTab || 'dossier');
  const [admissionMode, setAdmissionMode] = useState<string>(activeTab || 'post-bac');
  const [alternanceTab, setAlternanceTab] = useState<string>(activeTab || 'guide');
  const [entrepriseTab, setEntrepriseTab] = useState<string>(activeTab || 'offre');
  const [tarifsTab, setTarifsTab] = useState<'all' | 'scolarite' | 'financement' | 'distance'>('all');
  const [elearningTab, setElearningTab] = useState<'etudiant' | 'formateur'>('etudiant');

  useEffect(() => {
    setSubmittedNotice(null);
    if (activeTab) {
      if (page === 'paiements') setPaymentOption(activeTab);
      if (page === 'candidater') setAdmissionMode(activeTab);
      if (page === 'alternance') setAlternanceTab(activeTab);
      if (page === 'entreprises') setEntrepriseTab(activeTab);
      if (page === 'tarifs' && (activeTab === 'scolarite' || activeTab === 'financement' || activeTab === 'distance')) {
        setTarifsTab(activeTab);
      }
    }
    setFormState((prev) => ({ ...prev, formation: activeBts.title }));
  }, [page, activeTab, activeBts]);

  const handleGenericSubmit = (e: React.FormEvent, successMsg: string) => {
    e.preventDefault();
    setSubmittedNotice(successMsg);
  };

  /* ───────────────────────────────────────────────────────────────
     1. PRÉSENTATION DE L'ÉCOLE (exact: presentation-de-lecole)
     ─────────────────────────────────────────────────────────────── */
  if (page === 'presentation') {
    const blocks = EXACT_PAGE_BLOCKS['presentation'];
    const cadreText = blocks[2]?.text ?? '';
    const nousProposonsText = blocks[4]?.text ?? '';
    const quiSommesNousParas = blocks.slice(7, 10).map((b) => b.text);
    const approcheIntro = blocks[11]?.text ?? '';
    const approcheBullets = blocks.slice(12, 16).map((b) => b.text);
    const approcheGoal = blocks[16]?.text ?? '';
    const filieresIntro = blocks[17]?.text ?? '';
    const commerceTitle = blocks[18]?.text ?? '';
    const commerceBullets = blocks.slice(19, 22).map((b) => b.text);
    const mgmtTitle = blocks[22]?.text ?? '';
    const mgmtBullets = blocks.slice(23, 27).map((b) => b.text);

    const pillarNums = [blocks[28], blocks[31], blocks[34], blocks[37], blocks[40]];
    const pillarTitles = [blocks[29], blocks[32], blocks[35], blocks[38], blocks[41]];
    const pillarDescs = [blocks[30], blocks[33], blocks[36], blocks[39], blocks[42]];

    const objectifParas = blocks.slice(44, 46).map((b) => b.text);
    const missionIntro = blocks[47]?.text ?? '';
    const missionSub = blocks[48]?.text ?? '';
    const missionBullets = blocks.slice(49, 53).map((b) => b.text);
    const ouvertureIntro = blocks[54]?.text ?? '';
    const ouvertureBullets = blocks.slice(55, 59).map((b) => b.text);

    return (
      <>
        <PageBanner
          breadcrumb="Présentation de l’école"
          eyebrow={blocks[5]?.text ?? 'tout savoir sur marne la vallée bts'}
          title={blocks[0]?.text ?? 'Présentation'}
          description={nousProposonsText}
          image={IMAGES.heroCampus}
          onBack={() => onNavigate('home')}
          ctaLabel="Je candidate maintenant"
          onCta={() => onNavigate('candidater', { tab: 'post-bac' })}
          meta="Cité Descartes · Bac+2"
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">
          {/* Un Cadre Propice + nous proposons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#DD5350]/25 bg-[#FDF2F2] p-8">
              <h2 className="font-display text-2xl font-bold text-[#27293E]">{blocks[1]?.text}</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#3B4E63]">{cadreText}</p>
            </div>
            <div className="rounded-2xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-8">
              <h2 className="font-display text-2xl font-bold text-[#27293E]">{blocks[3]?.text}</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#3B4E63]">{nousProposonsText}</p>
            </div>
          </div>

          {/* qui sommes-nous ? */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7">
              <div className="text-xs font-semibold tracking-wider text-[#0D8A84] uppercase">
                {blocks[5]?.text}
              </div>
              <h2 className="mt-2 font-display text-2xl lg:text-4xl font-bold text-[#27293E] leading-tight">
                {blocks[6]?.text}
              </h2>
              {quiSommesNousParas.map((p, idx) => (
                <p key={idx} className="mt-4 text-[16px] leading-[1.75] text-[#3B4E63]">
                  {p}
                </p>
              ))}
            </div>
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200/80 min-h-[280px]">
              <img
                src={IMAGES.campusChamps}
                alt="MARNE LA VALLÉE BTS"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* une approche orientée vers l'emploi (filières & approche) */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 lg:p-10 space-y-6">
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-[#27293E]">
              {blocks[10]?.text}
            </h2>
            <p className="text-[16px] leading-relaxed text-[#3B4E63] font-medium">{approcheIntro}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[15px] text-[#3B4E63]">
              {approcheBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-[#F8F9FC] border border-slate-200/70 px-4 py-3"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#14B4AC] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-[16px] font-semibold text-[#27293E]">{approcheGoal}</p>

            <div className="pt-4 border-t border-slate-100">
              <p className="text-[16px] text-[#3B4E63] mb-5">{filieresIntro}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-6">
                  <h3 className="font-display text-lg font-bold text-[#27293E]">{commerceTitle}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#3B4E63]">
                    {commerceBullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="text-[#0D8A84] font-bold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-[#DD5350]/25 bg-[#FDF2F2] p-6">
                  <h3 className="font-display text-lg font-bold text-[#27293E]">{mgmtTitle}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#3B4E63]">
                    {mgmtBullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="text-[#DD5350] font-bold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 01 - 05 Pillars */}
          <div>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-[#27293E]">
              {blocks[27]?.text}
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {pillarNums.map((numBlock, idx) => {
                const numColors = ['text-[#27293E]', 'text-[#0D8A84]', 'text-[#DD5350]'];
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200/90 bg-white p-6 hover:border-[#14B4AC] transition-colors"
                  >
                    <div className={`text-sm font-bold tabular-nums ${numColors[idx % 3]}`}>
                      {numBlock?.text}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#27293E]">
                      {pillarTitles[idx]?.text}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5D70]">
                      {pillarDescs[idx]?.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notre Objectif / Notre Mission / Une ouverture nationale et internationale */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#27293E] p-7 text-white flex flex-col justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-[#7FE5DF]">
                  {blocks[43]?.text}
                </h2>
                {objectifParas.map((p, i) => (
                  <p key={i} className="mt-3 text-sm leading-relaxed text-white/85">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-7">
              <h2 className="font-display text-xl font-bold text-[#27293E]">{blocks[46]?.text}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3B4E63]">{missionIntro}</p>
              <p className="mt-3 text-sm font-semibold text-[#27293E]">{missionSub}</p>
              <ul className="mt-2.5 space-y-2 text-sm text-[#3B4E63]">
                {missionBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-[#0D8A84] font-bold">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#DD5350]/25 bg-[#FDF2F2] p-7 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-[#27293E]">
                  {blocks[53]?.text}
                </h2>
                <p className="mt-3 text-sm font-semibold text-[#27293E]">{ouvertureIntro}</p>
                <ul className="mt-2.5 space-y-2 text-sm text-[#3B4E63]">
                  {ouvertureBullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="text-[#DD5350] font-bold">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('candidater', { tab: 'post-bac' })}
                className="mt-6 w-full rounded-xl bg-[#DD5350] px-5 py-3 text-sm font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
              >
                Je candidate maintenant
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     2. ESPACE INFO (exact: espace-info-esmep)
     ─────────────────────────────────────────────────────────────── */
  if (page === 'espace-info') {
    return (
      <>
        <PageBanner
          breadcrumb="Espace Infos · Les 14 missions d’un CFA"
          eyebrow="ESPACE INFOS"
          title={EXACT_ESPACE_INFO.h1}
          description={EXACT_ESPACE_INFO.stageParagraphs[0]}
          image={IMAGES.campusChamps}
          onBack={() => onNavigate('home')}
          ctaLabel="Voir l’alternance"
          onCta={() => onNavigate('alternance', { tab: 'guide' })}
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">
          {/* Stage et emploi */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 lg:p-10">
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-[#27293E]">
              {EXACT_ESPACE_INFO.stageHeading}
            </h2>
            <div className="mt-4 space-y-4 text-[16px] leading-[1.75] text-[#3B4E63]">
              {EXACT_ESPACE_INFO.stageParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* Indicateur de performance + Plateformes */}
          <div className="rounded-2xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#14B4AC]/20 pb-6">
              <div>
                <h2 className="font-display text-2xl lg:text-3xl font-bold text-[#27293E]">
                  {EXACT_ESPACE_INFO.indicateurHeading}
                </h2>
              </div>
              <a
                href="https://marnevalleebts.fr/espace-info-esmep/#indicateur_de_performance"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#27293E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#14B4AC] transition-colors shrink-0"
              >
                <FileText className="h-4 w-4" />
                <span>{EXACT_ESPACE_INFO.indicateurDownloadLabel}</span>
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {EXACT_ESPACE_INFO.indicateurPlatforms.map((domain) => (
                <a
                  key={domain}
                  href={`https://${domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-medium text-[#27293E] hover:border-[#14B4AC] hover:text-[#0D8A84] transition-colors"
                >
                  <span>{domain}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Les 14 missions d'un CFA */}
          <div>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-[#27293E] mb-6">
              {EXACT_ESPACE_INFO.missionsHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EXACT_ESPACE_INFO.missions.map((mission, index) => {
                const idxColors = ['text-[#27293E]', 'text-[#0D8A84]', 'text-[#DD5350]'];
                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200/90 bg-white p-6 flex items-start gap-4 hover:border-[#14B4AC] transition-colors"
                  >
                    <span
                      className={`text-sm font-bold tabular-nums shrink-0 mt-0.5 ${idxColors[index % 3]}`}
                    >
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <p className="text-sm leading-relaxed text-[#3B4E63]">{mission}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     3. OUTILS ET MÉTHODES PÉDAGOGIQUES
     ─────────────────────────────────────────────────────────────── */
  if (page === 'outils-pedagogiques') {
    const blocks = EXACT_PAGE_BLOCKS['outils-pedagogiques'];
    const sections = groupBlocksByHeading(blocks, ['h2']);
    const title = blocks[0]?.text ?? 'Outils et Méthodes Pédagogiques';
    const descBlock =
      blocks.find((b) => b.text.startsWith('Votre formation est composée de supports'))?.text ??
      '';

    return (
      <>
        <PageBanner
          breadcrumb="Outils et méthodes pédagogiques"
          eyebrow="OUTILS ET MÉTHODES PÉDAGOGIQUES"
          title={title}
          description={descBlock}
          image={IMAGES.campusDistance}
          onBack={() => onNavigate('home')}
          ctaLabel="Campus à Distance"
          onCta={() => onNavigate('campus-distance')}
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((sec, idx) => {
              const cardStyles = [
                'border-slate-200/90 bg-white',
                'border-[#14B4AC]/30 bg-[#EEF8F7]',
                'border-[#DD5350]/25 bg-[#FDF2F2]',
                'border-[#27293E]/15 bg-white',
              ];
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border p-7 lg:p-8 ${cardStyles[idx % cardStyles.length]} ${
                    idx === 0 || idx === 3 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <BookOpen className="h-5 w-5 text-[#14B4AC] mt-1 shrink-0" />
                    <h2 className="font-display text-xl lg:text-2xl font-bold text-[#27293E]">
                      {sec.heading}
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 text-[15px] leading-[1.75] text-[#3B4E63]">
                    {sec.blocks.map((b, bi) => {
                      if (b.tag === 'h4') {
                        return (
                          <h3
                            key={bi}
                            className="pt-2 font-display text-lg font-bold text-[#27293E]"
                          >
                            {b.text}
                          </h3>
                        );
                      }
                      const isSubLead =
                        b.text ===
                          'Une mise en situation professionnelle : ce sont les travaux pratiques' ||
                        b.text === 'Conseils régionaux' ||
                        b.text === 'CPF de transition';
                      if (isSubLead) {
                        return (
                          <h3
                            key={bi}
                            className="pt-2 font-display text-base font-bold text-[#27293E]"
                          >
                            {b.text}
                          </h3>
                        );
                      }
                      return (
                        <RenderTextLines
                          key={bi}
                          text={b.text}
                          className="text-[15px] leading-[1.75] text-[#3B4E63]"
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     4. TARIFS ET FINANCEMENTS (+ Moyens de financement + Distance)
     ─────────────────────────────────────────────────────────────── */
  if (page === 'tarifs') {
    const scolariteRows = EXACT_TARIFS_SCOLARITE_TABLE.slice(2);
    const moyensHeaders = EXACT_MOYENS_FINANCEMENT_TABLE[0] || [];
    const moyensRows = EXACT_MOYENS_FINANCEMENT_TABLE.slice(1);
    const distanceHeaders = EXACT_TARIFS_DISTANCE_TABLE[0] || [];
    const distanceRows = EXACT_TARIFS_DISTANCE_TABLE.slice(1);

    return (
      <>
        <PageBanner
          breadcrumb="Tarifs et financements"
          eyebrow="TARIFS ET FINANCEMENTS"
          title="Tarifs et financements"
          description="Frais de Scolarité 2026-2027 — Grille complète — Formation Initiale & Apprentissage, Moyens de financement et Tarifs des formations à distance."
          image={IMAGES.commerceVente}
          onBack={() => onNavigate('home')}
          ctaLabel="Paiements en ligne"
          onCta={() => onNavigate('paiements', { tab: 'dossier' })}
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">
          {/* Sub-navigation Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#EEF8F7] rounded-xl w-fit">
            {[
              { id: 'all', label: 'Toutes les grilles' },
              { id: 'scolarite', label: 'Frais de Scolarité 2026-2027' },
              { id: 'financement', label: 'Moyens de financement' },
              { id: 'distance', label: 'Tarifs des formations à distance' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTarifsTab(t.id as typeof tarifsTab)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  tarifsTab === t.id
                    ? 'bg-[#27293E] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#27293E]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* 4A. Frais de Scolarité 2026-2027 */}
          {(tarifsTab === 'all' || tarifsTab === 'scolarite') && (
            <section className="space-y-5">
              <div>
                <div className="text-xs font-semibold text-[#0D8A84]">
                  Frais de Scolarité 2026-2027 – LSB Lyon
                </div>
                <h2 className="mt-1 font-display text-2xl lg:text-3xl font-bold text-[#27293E]">
                  Frais de Scolarité 2026-2027
                </h2>
                <p className="mt-1 text-sm text-[#4B5D70]">
                  Grille complète — Formation Initiale &amp; Apprentissage
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white">
                <table className="w-full min-w-[980px] text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#27293E] text-white">
                      <th rowSpan={2} className="px-4 py-3.5 font-semibold border-r border-white/15">
                        Niveau d&apos;études
                      </th>
                      <th colSpan={6} className="px-4 py-2.5 text-center font-semibold border-r border-white/15">
                        Formation en Initiale
                      </th>
                      <th colSpan={2} className="px-4 py-2.5 text-center font-semibold bg-[#1E2E50]">
                        Formation en Apprentissage
                      </th>
                    </tr>
                    <tr className="bg-[#EEF8F7] text-[#27293E] border-b border-[#14B4AC]/25 text-xs">
                      <th className="px-3.5 py-3 font-semibold">Frais annuels de scolarité</th>
                      <th className="px-3.5 py-3 font-semibold">
                        Frais d’Inscription (non remboursable, valable pour 2 rentrées)
                      </th>
                      <th className="px-3.5 py-3 font-semibold">
                        Acompte de scolarité (min 1 000 € – remboursable en cas de refus de visa)
                      </th>
                      <th className="px-3.5 py-3 font-semibold">1re échéance (40 %)</th>
                      <th className="px-3.5 py-3 font-semibold">2e échéance (30 %)</th>
                      <th className="px-3.5 py-3 font-semibold border-r border-slate-200">
                        3e échéance (30 %)
                      </th>
                      <th className="px-3.5 py-3 font-semibold">Frais annuels de scolarité</th>
                      <th className="px-3.5 py-3 font-semibold">Frais d&apos;inscription</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {scolariteRows.map((row) => (
                      <tr key={row[0]} className="hover:bg-[#F8F9FC] transition-colors">
                        <td className="px-4 py-3.5 font-semibold text-[#27293E] bg-[#F8F9FC]">
                          {row[0]}
                        </td>
                        <td className="px-3.5 py-3.5 font-semibold text-[#0D8A84]">{row[1]}</td>
                        <td className="px-3.5 py-3.5 text-slate-600">{row[2]}</td>
                        <td className="px-3.5 py-3.5 text-slate-600">{row[3]}</td>
                        <td className="px-3.5 py-3.5 text-slate-600">{row[4]}</td>
                        <td className="px-3.5 py-3.5 text-slate-600">{row[5]}</td>
                        <td className="px-3.5 py-3.5 text-slate-600 border-r border-slate-200">
                          {row[6]}
                        </td>
                        <td className="px-3.5 py-3.5 text-slate-700">{row[7]}</td>
                        <td className="px-3.5 py-3.5 font-medium text-[#DD5350]">{row[8]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-[#F8F9FC] p-6 text-sm leading-relaxed text-[#3B4E63]">
                <p className="font-semibold text-[#27293E]">NB : Vous pouvez bénéficier de :</p>
                <ul className="mt-2 space-y-1">
                  <li>
                    • Une réduction de 5 % sur les frais de scolarité, sous réserve d&apos;un
                    règlement en une fois.
                  </li>
                  <li>
                    • Un échéancier de paiement allant jusqu&apos;à 7 échéances, disponible sur
                    demande.
                  </li>
                </ul>
              </div>
            </section>
          )}

          {/* 4B. Moyens de financement */}
          {(tarifsTab === 'all' || tarifsTab === 'financement') && (
            <section className="space-y-5">
              <div>
                <h2 className="font-display text-2xl lg:text-3xl font-bold text-[#27293E]">
                  Moyens de financement
                </h2>
                <p className="mt-2 text-[15.5px] leading-relaxed text-[#3B4E63]">
                  Plusieurs solutions de financement peuvent être envisagées afin de faciliter la
                  prise en charge des frais de formation et d’accompagner chaque étudiant dans la
                  réussite de son projet académique et professionnel.
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white">
                <table className="w-full min-w-[920px] text-left text-sm border-collapse">
                  <thead className="bg-[#EEF8F7] text-[#27293E] border-b border-[#14B4AC]/25">
                    <tr>
                      {moyensHeaders.map((h) => (
                        <th key={h} className="px-4 py-3.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {moyensRows.map((row) => (
                      <tr key={row[0]} className="hover:bg-[#F8F9FC] transition-colors align-top">
                        <td className="px-4 py-4 font-semibold text-[#27293E] whitespace-nowrap">
                          {row[0]}
                        </td>
                        <td className="px-4 py-4 text-[#3B4E63]">{row[1]}</td>
                        <td className="px-4 py-4 text-[#0D8A84] font-medium">{row[2]}</td>
                        <td className="px-4 py-4 text-[#3B4E63]">{row[3]}</td>
                        <td className="px-4 py-4 text-[#3B4E63]">{row[4]}</td>
                        <td className="px-4 py-4 text-[#4B5D70]">{row[5]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-2xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-6 text-sm leading-relaxed text-[#27293E]">
                Bon à savoir : selon votre profil, plusieurs solutions peuvent parfois être combinées
                afin de faciliter la prise en charge de votre formation. Pour être orienté vers le
                dispositif le plus adapté, nous vous invitons à vous rapprocher du campus concerné.
              </div>
            </section>
          )}

          {/* 4C. Tarifs des formations à distance */}
          {(tarifsTab === 'all' || tarifsTab === 'distance') && (
            <section className="space-y-5">
              <div>
                <div className="text-xs font-semibold text-[#DD5350]">
                  DÉCOUVREZ TOUS LES TARIFS POUR ACCÉDER AUX FORMATIONS
                </div>
                <h2 className="mt-1 font-display text-2xl lg:text-3xl font-bold text-[#27293E]">
                  GRILLE DES TARIFS – FORMATIONS À DISTANCE
                </h2>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white">
                <table className="w-full min-w-[820px] text-left text-sm border-collapse">
                  <thead className="bg-[#27293E] text-white">
                    <tr>
                      {distanceHeaders.map((h) => (
                        <th key={h} className="px-4 py-3.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {distanceRows.map((row) => (
                      <tr key={row[0]} className="hover:bg-[#F8F9FC] transition-colors">
                        <td className="px-4 py-3.5 font-semibold text-[#27293E]">{row[0]}</td>
                        <td className="px-4 py-3.5 text-slate-600">{row[1]}</td>
                        <td className="px-4 py-3.5 font-medium text-[#0D8A84]">{row[2]}</td>
                        <td className="px-4 py-3.5 font-bold text-[#27293E]">{row[3]}</td>
                        <td className="px-4 py-3.5 text-slate-600">{row[4]}</td>
                        <td className="px-4 py-3.5 text-slate-600">{row[5]}</td>
                        <td className="px-4 py-3.5 text-slate-600">{row[6]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('paiements', { tab: 'dossier' })}
              className="rounded-lg bg-[#DD5350] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
            >
              Accéder aux paiements en ligne
            </button>
            <button
              type="button"
              onClick={() => onNavigate('candidater', { tab: 'post-bac' })}
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#27293E] hover:border-[#14B4AC] transition-colors cursor-pointer"
            >
              Déposer ma candidature
            </button>
          </div>
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     5. FICHE PROGRAMME BTS (16 pages exactes depuis EXACT_BTS_PAGES)
     ─────────────────────────────────────────────────────────────── */
  if (page === 'bts-detail') {
    const exactBts = EXACT_BTS_PAGES[activeBts.id];
    const related = BTS_PROGRAMS.filter(
      (p) => p.category === activeBts.category && p.id !== activeBts.id
    );
    const presSec = exactBts?.sections.find((s) => s.heading === 'Présentation');
    const leadPara =
      presSec?.items.find(
        (it) =>
          it.type === 'p' &&
          !it.text.startsWith('Titre enregistré') &&
          !it.text.startsWith('Certification :')
      )?.text || activeBts.summary;

    return (
      <>
        <PageBanner
          breadcrumb={activeBts.shortTitle}
          eyebrow={`${activeBts.category} · ${activeBts.rncp} · ${activeBts.level}`}
          title={exactBts?.h1 || activeBts.title}
          description={leadPara}
          image={activeBts.image}
          onBack={() => onNavigate('home')}
          ctaLabel="Je candidate à ce BTS"
          onCta={() => onNavigate('candidater', { tab: 'post-bac', bts: activeBts })}
          meta={activeBts.modalities.slice(0, 3).join(' · ')}
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-10">
          {/* Quick Header Card with Photo + Action Buttons */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-slate-200/90 bg-white p-6 lg:p-8">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold tracking-wider text-[#0D8A84]">
                  {activeBts.category} · {activeBts.level}
                </div>
                <h2 className="mt-2 font-display text-2xl lg:text-3xl font-bold leading-tight text-[#27293E]">
                  {activeBts.title}
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.75] text-[#3B4E63]">{leadPara}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('candidater', { tab: 'post-bac', bts: activeBts })}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#DD5350] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
                >
                  <span>Je candidate à ce BTS</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tarifs')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-medium text-[#27293E] hover:border-[#14B4AC] transition-colors cursor-pointer"
                >
                  <span>Tarifs &amp; Financements</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200/80 min-h-[240px]">
              <img
                src={activeBts.image}
                alt={activeBts.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Exact Verbatim Sections from WordPress page */}
          {exactBts && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {exactBts.sections.map((sec, idx) => {
                const isWide =
                  sec.heading === 'Présentation' ||
                  sec.heading === 'Objectifs de la formation' ||
                  sec.heading === 'Programme de la formation' ||
                  sec.heading === 'Débouchés';
                const tone =
                  sec.heading === "Poursuite d'étude"
                    ? 'border-[#DD5350]/25 bg-[#FDF2F2]'
                    : sec.heading === 'Modalités et délais d’accès' || sec.heading === 'Financement'
                      ? 'border-[#14B4AC]/30 bg-[#EEF8F7]'
                      : 'border-slate-200/90 bg-white';

                return (
                  <section
                    key={`${sec.heading}-${idx}`}
                    className={`rounded-2xl border p-7 ${tone} ${isWide ? 'lg:col-span-2' : ''}`}
                  >
                    <h2 className="font-display text-xl lg:text-2xl font-bold text-[#27293E]">
                      {sec.heading}
                    </h2>
                    <div className="mt-4 space-y-3">
                      {sec.items.map((item, ii) => {
                        if (item.type === 'sub') {
                          return (
                            <h3
                              key={ii}
                              className="pt-2 font-display text-base font-bold text-[#27293E]"
                            >
                              {item.text}
                            </h3>
                          );
                        }
                        if (item.type === 'li') {
                          return (
                            <div
                              key={ii}
                              className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#3B4E63]"
                            >
                              <CheckCircle2 className="h-4 w-4 text-[#14B4AC] mt-1 shrink-0" />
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
                            <div key={ii} className="text-[15px] leading-relaxed text-[#3B4E63]">
                              <span>{prefix}</span>
                              <button
                                type="button"
                                onClick={() => onNavigate('tarifs')}
                                className="font-semibold text-[#0D8A84] underline hover:text-[#DD5350] cursor-pointer"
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
                            className="text-[15px] leading-[1.7] text-[#3B4E63]"
                          />
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          {related.length > 0 && (
            <div className="pt-10 border-t border-slate-200">
              <h2 className="font-display text-xl font-bold text-[#27293E] mb-5">
                Autres formations de la filière {activeBts.category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((prog) => (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => onNavigate('bts-detail', { bts: prog })}
                    className="rounded-xl border border-slate-200 bg-white p-5 text-left hover:border-[#14B4AC] transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-medium text-[#0D8A84]">{prog.rncp}</div>
                    <div className="mt-1 font-display text-base font-bold text-[#27293E]">
                      {prog.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     6. CAMPUS CHAMPS-SUR-MARNE & CAMPUS À DISTANCE
     ─────────────────────────────────────────────────────────────── */
  if (page === 'campus-champs' || page === 'campus-distance') {
    const isChamps = page === 'campus-champs';
    const blocks = isChamps
      ? EXACT_PAGE_BLOCKS['campus-champs']
      : EXACT_PAGE_BLOCKS['campus-distance'];

    return (
      <>
        <PageBanner
          breadcrumb={isChamps ? 'Campus de Champs-sur-Marne' : 'Campus A Distance'}
          eyebrow={blocks[1]?.text ?? 'marne la vallée bts'}
          title={blocks[0]?.text ?? ''}
          description={blocks[3]?.text ?? ''}
          image={isChamps ? IMAGES.campusChamps : IMAGES.campusDistance}
          onBack={() => onNavigate('home')}
          ctaLabel="Je candidate maintenant"
          onCta={() => onNavigate('candidater', { tab: isChamps ? 'post-bac' : 'distance' })}
          meta={isChamps ? SCHOOL_INFO.address : 'E-learning & Supports postaux'}
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              type="button"
              onClick={() => onNavigate('campus-champs')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                isChamps
                  ? 'bg-[#27293E] text-white'
                  : 'bg-[#EEF8F7] text-slate-700 hover:text-[#27293E]'
              }`}
            >
              Campus de Champs-sur-Marne
            </button>
            <button
              type="button"
              onClick={() => onNavigate('campus-distance')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                !isChamps
                  ? 'bg-[#14B4AC] text-white'
                  : 'bg-[#EEF8F7] text-slate-700 hover:text-[#27293E]'
              }`}
            >
              Campus A Distance
            </button>
          </div>

          {isChamps ? (
            <div className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                <div className="lg:col-span-7">
                  <div className="text-xs font-semibold text-[#0D8A84]">{blocks[4]?.text}</div>
                  <h2 className="mt-2 font-display text-2xl lg:text-3xl font-bold text-[#27293E]">
                    {blocks[2]?.text}
                  </h2>
                  <p className="mt-4 text-[16px] leading-[1.75] text-[#3B4E63]">{blocks[3]?.text}</p>
                  <div className="mt-6 rounded-xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-5 text-sm text-[#27293E]">
                    <strong>{blocks[5]?.text}</strong>
                  </div>
                </div>
                <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200/80 min-h-[260px]">
                  <img
                    src={IMAGES.campusChamps}
                    alt="Campus de Champs-sur-Marne Cité Descartes"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-[#27293E]">
                    {blocks[6]?.text}
                  </h3>
                  <p className="mt-2 text-sm text-[#3B4E63]">{blocks[7]?.text}</p>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4B5D70]">
                    {blocks.slice(8, 11).map((li, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#14B4AC] font-bold">•</span>
                        <span>{li.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-[#27293E]">
                    {blocks[11]?.text}
                  </h3>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#4B5D70]">
                    {blocks.slice(12, 14).map((li, i) => (
                      <li key={i}>{li.text}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-[#27293E]">
                    {blocks[14]?.text}
                  </h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#0D8A84]">
                    {blocks[15]?.text}
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#4B5D70]">
                    <li className="flex items-start gap-2">
                      <Train className="h-4 w-4 text-[#14B4AC] mt-0.5 shrink-0" />
                      <span>{blocks[16]?.text}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Bus className="h-4 w-4 text-[#14B4AC] mt-0.5 shrink-0" />
                      <span>{blocks[17]?.text}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Car className="h-4 w-4 text-[#DD5350] mt-0.5 shrink-0" />
                      <span>{blocks[18]?.text}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                <div className="lg:col-span-7">
                  <div className="text-xs font-semibold text-[#0D8A84]">{blocks[1]?.text}</div>
                  <h2 className="mt-2 font-display text-2xl lg:text-3xl font-bold text-[#27293E]">
                    {blocks[2]?.text}
                  </h2>
                  <p className="mt-4 text-[16px] leading-[1.75] text-[#3B4E63]">{blocks[3]?.text}</p>
                  <div className="mt-6 rounded-xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-5 text-sm text-[#27293E]">
                    <strong>{blocks[4]?.text}</strong>
                  </div>
                </div>
                <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200/80 min-h-[260px]">
                  <img
                    src={IMAGES.campusDistance}
                    alt="Campus à Distance MARNE LA VALLÉE BTS"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-7 space-y-3">
                  <h2 className="font-display text-xl font-bold text-[#27293E]">
                    {blocks[5]?.text}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#4B5D70]">{blocks[6]?.text}</p>
                  <p className="text-sm leading-relaxed text-[#4B5D70]">{blocks[7]?.text}</p>
                </div>
                <div className="rounded-2xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-7 space-y-3">
                  <div className="text-xs font-semibold text-[#0D8A84]">{blocks[9]?.text}</div>
                  <h2 className="font-display text-xl font-bold text-[#27293E]">
                    {blocks[8]?.text}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#3B4E63]">{blocks[10]?.text}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate('candidater', { tab: 'distance' })}
                    className="mt-2 rounded-lg bg-[#DD5350] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
                  >
                    Admission étudiant à distance
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-7 lg:p-8">
                <h2 className="font-display text-xl lg:text-2xl font-bold text-[#27293E]">
                  {blocks[11]?.text}
                </h2>
                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-xl bg-[#F8F9FC] border border-slate-200/80 p-5">
                    <RenderTextLines
                      text={blocks[12]?.text ?? ''}
                      className="text-sm leading-relaxed text-[#3B4E63]"
                    />
                  </div>
                  <div className="rounded-xl bg-[#FDF2F2] border border-[#DD5350]/20 p-5">
                    <RenderTextLines
                      text={blocks[13]?.text ?? ''}
                      className="text-sm leading-relaxed text-[#3B4E63]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     7. ALTERNANCE (guide + offres + recueil)
     ─────────────────────────────────────────────────────────────── */
  if (page === 'alternance') {
    const guideBlocks = EXACT_PAGE_BLOCKS['alternance-guide'];
    const offresBlocks = EXACT_PAGE_BLOCKS['alternance-offres'];
    const offresSections = groupBlocksByHeading(offresBlocks, ['h2']);

    return (
      <>
        <PageBanner
          breadcrumb="Alternance"
          eyebrow="FORMATION EN ALTERNANCE"
          title={
            alternanceTab === 'offres'
              ? offresBlocks[0]?.text ?? "Candidater à nos offres d'Alternance"
              : alternanceTab === 'recueil'
                ? 'Fiche de recueil de l’étudiant'
                : guideBlocks[0]?.text ?? "En savoir plus sur l'Alternance"
          }
          description={
            alternanceTab === 'offres'
              ? offresBlocks[offresBlocks.length - 1]?.text ?? ''
              : guideBlocks[2]?.text ?? ''
          }
          image={IMAGES.alternance}
          onBack={() => onNavigate('home')}
          ctaLabel={alternanceTab === 'offres' ? 'Fiche de recueil de l’étudiant' : "Candidater à nos offres d'Alternance"}
          onCta={() => setAlternanceTab(alternanceTab === 'offres' ? 'recueil' : 'offres')}
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#EEF8F7] rounded-xl w-fit">
            {[
              { id: 'guide', label: 'En savoir plus sur l’alternance' },
              { id: 'offres', label: 'Candidater à nos offres d’alternance' },
              { id: 'recueil', label: 'Fiche de recueil de l’étudiant' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setAlternanceTab(t.id);
                  setSubmittedNotice(null);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  alternanceTab === t.id
                    ? 'bg-[#27293E] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#27293E]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {alternanceTab === 'guide' && (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5 rounded-2xl border border-slate-200/90 bg-white p-8">
                <h2 className="font-display text-2xl font-bold text-[#27293E]">
                  {guideBlocks[1]?.text}
                </h2>
                <p className="text-[15.5px] leading-[1.75] text-[#3B4E63] font-medium">
                  {guideBlocks[2]?.text}
                </p>
                <div className="space-y-4">
                  <h3 className="font-display text-lg font-bold text-[#27293E]">
                    {guideBlocks[3]?.text}
                  </h3>
                  <RenderTextLines
                    text={guideBlocks[4]?.text ?? ''}
                    className="text-[15px] leading-[1.75] text-[#3B4E63]"
                  />

                  <h3 className="font-display text-lg font-bold text-[#27293E]">
                    {guideBlocks[5]?.text}
                  </h3>
                  <RenderTextLines
                    text={guideBlocks[6]?.text ?? ''}
                    className="text-[15px] leading-[1.75] text-[#3B4E63]"
                  />

                  <h3 className="font-display text-lg font-bold text-[#27293E]">
                    {guideBlocks[7]?.text}
                  </h3>
                  <RenderTextLines
                    text={guideBlocks[8]?.text ?? ''}
                    className="text-[15px] leading-[1.75] text-[#3B4E63]"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-8 space-y-4">
                <Briefcase className="h-6 w-6 text-[#0D8A84]" />
                <h2 className="font-display text-2xl font-bold text-[#27293E]">
                  {guideBlocks[9]?.text}
                </h2>
                <RenderTextLines
                  text={guideBlocks[10]?.text ?? ''}
                  className="text-[15px] leading-[1.75] text-[#3B4E63]"
                />
                <RenderTextLines
                  text={guideBlocks[11]?.text ?? ''}
                  className="text-[15px] leading-[1.75] text-[#3B4E63]"
                />
                <button
                  type="button"
                  onClick={() => setAlternanceTab('offres')}
                  className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#27293E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#14B4AC] transition-colors cursor-pointer"
                >
                  <span>Candidater à nos offres d&apos;Alternance</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {alternanceTab === 'offres' && (
            <div className="mt-8 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {offresSections.map((sec, idx) => (
                  <section
                    key={idx}
                    className={`rounded-2xl border p-7 ${
                      idx === 0
                        ? 'border-[#14B4AC]/30 bg-[#EEF8F7]'
                        : idx === 1
                          ? 'border-slate-200/90 bg-white'
                          : 'border-[#DD5350]/25 bg-[#FDF2F2]'
                    }`}
                  >
                    <h2 className="font-display text-2xl font-bold text-[#27293E]">
                      {sec.heading}
                    </h2>
                    <div className="mt-4 space-y-3 text-[15px] leading-[1.75] text-[#3B4E63]">
                      {sec.blocks.map((b, bi) => {
                        if (b.tag === 'txt') {
                          return (
                            <h3
                              key={bi}
                              className="pt-2 font-display text-base font-bold text-[#27293E]"
                            >
                              {b.text}
                            </h3>
                          );
                        }
                        if (b.tag === 'li') {
                          return (
                            <div key={bi} className="flex items-start gap-2.5">
                              <CheckCircle2 className="h-4 w-4 text-[#14B4AC] mt-1 shrink-0" />
                              <RenderTextLines text={b.text} />
                            </div>
                          );
                        }
                        return <RenderTextLines key={bi} text={b.text} />;
                      })}
                    </div>
                  </section>
                ))}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setAlternanceTab('recueil')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#DD5350] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
                >
                  <span>Remplir la fiche de recueil de l’étudiant</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {alternanceTab === 'recueil' && (
            <div className="mt-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-7">
              <h2 className="font-display text-2xl font-bold text-[#27293E]">
                Fiche de recueil de l’étudiant
              </h2>
              {submittedNotice ? (
                <div className="mt-5 rounded-xl bg-[#E6F7F6] p-5 text-sm text-[#27293E] flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#0D8A84] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Dossier transmis</p>
                    <p className="mt-1">{submittedNotice}</p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) =>
                    handleGenericSubmit(
                      e,
                      'Votre fiche de recueil a bien été enregistrée. Notre service relations entreprises vous contactera sous 72 heures.'
                    )
                  }
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="text"
                      placeholder="Nom"
                      value={formState.nom}
                      onChange={(e) => setFormState({ ...formState, nom: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                    />
                    <input
                      required
                      type="text"
                      placeholder="Prénom"
                      value={formState.prenom}
                      onChange={(e) => setFormState({ ...formState, prenom: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="email"
                      placeholder="Email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Téléphone"
                      value={formState.telephone}
                      onChange={(e) => setFormState({ ...formState, telephone: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Précisez le BTS visé et votre projet d’alternance..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#DD5350] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
                  >
                    Envoyer ma fiche
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     8. ENTREPRISES (deposez-une-offre + formez-vos-collaborateurs)
     ─────────────────────────────────────────────────────────────── */
  if (page === 'entreprises') {
    const blocks =
      entrepriseTab === 'offre'
        ? EXACT_PAGE_BLOCKS['entreprises-offre']
        : EXACT_PAGE_BLOCKS['entreprises-salaries'];

    const h1Title = blocks[0]?.text ?? 'Déposez une offre';
    const eyebrowSchool = blocks[1]?.text ?? 'MARNE LA VALEE BTS';
    const lesOffresHeading = blocks[2]?.text ?? 'Les offres';
    const mainParagraph = blocks[3]?.text ?? '';
    const bullets = blocks.filter((b) => b.tag === 'li').map((b) => b.text);
    const h4Cards = [
      {
        title: blocks.find((b) => b.text === 'Programme Innovant')?.text ?? 'Programme Innovant',
        desc:
          blocks[blocks.findIndex((b) => b.text === 'Programme Innovant') + 1]?.text ?? '',
        bg: 'bg-[#27293E]',
        img: IMAGES.heroCampus,
      },
      {
        title: blocks.find((b) => b.text === 'Professeurs Experts')?.text ?? 'Professeurs Experts',
        desc:
          blocks[blocks.findIndex((b) => b.text === 'Professeurs Experts') + 1]?.text ?? '',
        bg: 'bg-[#14B4AC]',
        img: IMAGES.alternance,
      },
      {
        title: blocks.find((b) => b.text === 'Diplôme RNCP')?.text ?? 'Diplôme RNCP',
        desc: blocks[blocks.findIndex((b) => b.text === 'Diplôme RNCP') + 1]?.text ?? '',
        bg: 'bg-[#DD5350]',
        img: IMAGES.techData,
      },
    ];
    const formHeading = blocks.find((b) => b.text === 'Formulez Votre Offre')?.text ?? 'Formulez Votre Offre';
    const formSub =
      blocks[blocks.findIndex((b) => b.text === 'Formulez Votre Offre') + 1]?.text ?? '';

    return (
      <>
        <PageBanner
          breadcrumb="Entreprises"
          eyebrow={eyebrowSchool}
          title={h1Title}
          description={mainParagraph}
          image={IMAGES.commerceVente}
          onBack={() => onNavigate('home')}
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#EEF8F7] rounded-xl w-fit">
            <button
              type="button"
              onClick={() => {
                setEntrepriseTab('offre');
                setSubmittedNotice(null);
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                entrepriseTab === 'offre' ? 'bg-[#27293E] text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Déposez une offre d’alternance
            </button>
            <button
              type="button"
              onClick={() => {
                setEntrepriseTab('salaries');
                setSubmittedNotice(null);
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                entrepriseTab === 'salaries' ? 'bg-[#14B4AC] text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Formez vos salariés
            </button>
          </div>

          {/* Les offres block */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8">
            <div className="text-xs font-semibold text-[#0D8A84]">{eyebrowSchool}</div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#27293E]">
              {lesOffresHeading}
            </h2>
            <RenderTextLines
              text={mainParagraph}
              className="mt-4 text-[16px] leading-[1.75] text-[#3B4E63]"
            />
            <ul className="mt-5 flex flex-wrap gap-3">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#14B4AC]/30 bg-[#EEF8F7] px-4 py-2 text-sm font-medium text-[#27293E]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#14B4AC]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3 Cards matching screenshot 1 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {h4Cards.map((c) => (
              <div
                key={c.title}
                className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm flex flex-col"
              >
                <div className="h-44 w-full overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className={`${c.bg} text-white p-7 flex-1`}>
                  <h3 className="font-display text-xl font-bold text-white">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/90">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Formulez Votre Offre + Interactive Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-7 lg:p-9">
              <h2 className="font-display text-2xl font-bold text-[#27293E]">{formHeading}</h2>
              <p className="mt-2 text-sm text-[#4B5D70]">{formSub}</p>
              {submittedNotice ? (
                <div className="mt-5 rounded-xl bg-[#E6F7F6] p-5 text-sm text-[#27293E] flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#0D8A84] shrink-0 mt-0.5" />
                  <span>{submittedNotice}</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) =>
                    handleGenericSubmit(
                      e,
                      entrepriseTab === 'offre'
                        ? 'Votre offre d’alternance a été transmise à notre équipe pédagogique pour diffusion auprès de nos candidats.'
                        : 'Votre demande de formation de collaborateurs a été enregistrée. Un conseiller entreprises vous répondra sous 72h.'
                    )
                  }
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="text"
                      placeholder="Nom de l’entreprise"
                      value={companyForm.entreprise}
                      onChange={(e) => setCompanyForm({ ...companyForm, entreprise: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                    />
                    <input
                      required
                      type="text"
                      placeholder="Nom du contact"
                      value={companyForm.contact}
                      onChange={(e) => setCompanyForm({ ...companyForm, contact: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="email"
                      placeholder="Email professionnel"
                      value={companyForm.email}
                      onChange={(e) => setCompanyForm({ ...companyForm, email: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                    />
                    <select
                      value={companyForm.btsCible}
                      onChange={(e) => setCompanyForm({ ...companyForm, btsCible: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-[#14B4AC] focus:outline-none"
                    >
                      {BTS_PROGRAMS.map((p) => (
                        <option key={p.id} value={p.shortTitle}>
                          {p.shortTitle}
                        </option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    rows={4}
                    placeholder="Détails de la mission ou du besoin de formation..."
                    value={companyForm.description}
                    onChange={(e) => setCompanyForm({ ...companyForm, description: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#DD5350] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
                  >
                    Transmettre ma demande
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-7 space-y-4">
              <Building2 className="h-6 w-6 text-[#0D8A84]" />
              <h3 className="font-display text-xl font-bold text-[#27293E]">{eyebrowSchool}</h3>
              <p className="text-sm leading-relaxed text-[#3B4E63]">
                {SCHOOL_INFO.address}
                <br />
                {SCHOOL_INFO.emailContact} / {SCHOOL_INFO.emailAdmission}
                <br />
                {SCHOOL_INFO.phonesShort}
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     9. CANDIDATER (4 fiches exactes)
     ─────────────────────────────────────────────────────────────── */
  if (page === 'candidater') {
    const tabs = [
      { id: 'post-bac', label: 'Admissions Post-BAC', key: 'candidater-post-bac' },
      { id: 'france', label: 'Admission étudiant en France', key: 'candidater-france' },
      { id: 'hors-france', label: 'Admission étudiant hors France', key: 'candidater-hors-france' },
      { id: 'distance', label: 'Admission étudiant à distance', key: 'candidater-distance' },
    ];
    const currentTabObj = tabs.find((t) => t.id === admissionMode) || tabs[0];
    const blocks = EXACT_PAGE_BLOCKS[currentTabObj.key];
    const exactTitle = blocks[0]?.text ?? currentTabObj.label;
    const exactParas = blocks.filter((b) => b.tag === 'p').map((b) => b.text);

    return (
      <>
        <PageBanner
          breadcrumb="Candidater"
          eyebrow="ADMISSIONS"
          title={exactTitle}
          description={exactParas.slice(0, 2).join(' ')}
          image={IMAGES.heroCampus}
          onBack={() => onNavigate('home')}
          meta="Frais de dossier : 40 €"
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#EEF8F7] rounded-xl w-fit">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setAdmissionMode(t.id);
                  setSubmittedNotice(null);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  admissionMode === t.id
                    ? 'bg-[#27293E] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#27293E]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-7 lg:p-9">
              {/* Verbatim intro lines of the active page */}
              <div className="mb-6 rounded-xl border border-[#14B4AC]/25 bg-[#F8F9FC] p-5 space-y-2.5 text-sm leading-relaxed text-[#3B4E63]">
                <h2 className="font-display text-2xl font-bold text-[#27293E]">{exactTitle}</h2>
                {exactParas.map((p, i) => (
                  <RenderTextLines key={i} text={p} />
                ))}
              </div>

              {submittedNotice ? (
                <div className="rounded-xl bg-[#E6F7F6] p-6 text-[#27293E]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#0D8A84] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-xl font-bold">Candidature enregistrée</h3>
                      <p className="mt-2 text-sm leading-relaxed">{submittedNotice}</p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => onNavigate('paiements', { tab: 'dossier' })}
                          className="rounded-lg bg-[#DD5350] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
                        >
                          Paiement frais de dossier (40 €)
                        </button>
                        <button
                          type="button"
                          onClick={() => setSubmittedNotice(null)}
                          className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-[#27293E] cursor-pointer"
                        >
                          Modifier ma fiche
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) =>
                    handleGenericSubmit(
                      e,
                      `Merci ${formState.prenom} ${formState.nom}. Votre fiche (${exactTitle}) pour le programme ${formState.formation} a été transmise à ${SCHOOL_INFO.emailAdmission}.`
                    )
                  }
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1.5">
                        Nom
                      </label>
                      <input
                        required
                        type="text"
                        value={formState.nom}
                        onChange={(e) => setFormState({ ...formState, nom: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1.5">
                        Prénom
                      </label>
                      <input
                        required
                        type="text"
                        value={formState.prenom}
                        onChange={(e) => setFormState({ ...formState, prenom: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1.5">
                        Email
                      </label>
                      <input
                        required
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1.5">
                        Téléphone
                      </label>
                      <input
                        required
                        type="tel"
                        value={formState.telephone}
                        onChange={(e) => setFormState({ ...formState, telephone: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1.5">
                        BTS souhaité
                      </label>
                      <select
                        value={formState.formation}
                        onChange={(e) => setFormState({ ...formState, formation: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-[#14B4AC] focus:outline-none"
                      >
                        {BTS_PROGRAMS.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1.5">
                        Mode de scolarité
                      </label>
                      <select
                        value={formState.rythme}
                        onChange={(e) => setFormState({ ...formState, rythme: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-[#14B4AC] focus:outline-none"
                      >
                        <option value="Alternance">Alternance</option>
                        <option value="Formation Initiale">Formation Initiale</option>
                        <option value="Campus à Distance">Campus à Distance</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#DD5350] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
                  >
                    <span>COMMENCER</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-6">
                <h3 className="font-display text-lg font-bold text-[#27293E]">
                  Paiement frais de dossier
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3B4E63]">
                  Vous devez vous acquittez des frais de dossier de 40€ à joindre à cette
                  candidature payable en ligne via le menu Paiement frais de dossier
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('paiements', { tab: 'dossier' })}
                  className="mt-4 text-xs font-semibold text-[#DD5350] hover:text-[#27293E] cursor-pointer"
                >
                  Aller au paiement frais de dossier →
                </button>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-[#4B5D70] space-y-2">
                <div className="font-semibold text-[#27293E]">Services Admissions</div>
                <p>Hors de France : {SCHOOL_INFO.phoneAbroad}</p>
                <p>En France : {SCHOOL_INFO.phoneFrance}</p>
                <p>{SCHOOL_INFO.emailAdmission}</p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     10. PAIEMENTS EN LIGNE (3 pages exactes)
     ─────────────────────────────────────────────────────────────── */
  if (page === 'paiements') {
    const items = [
      { id: 'dossier', key: 'paiement-dossier', title: 'Paiement frais de dossier', amount: '40 €' },
      { id: 'inscription', key: 'paiement-inscription', title: "Paiement frais d'inscription", amount: '1 000 €' },
      { id: 'acompte', key: 'paiement-acompte', title: 'Paiement Acompte Scolarité', amount: '1 000 €' },
    ];
    const current = items.find((i) => i.id === paymentOption) || items[0];
    const blocks = EXACT_PAGE_BLOCKS[current.key].filter(
      (b) => !['DOSSIER', 'INSCRIPTION', 'payer en ligne'].includes(b.text)
    );
    const sections = groupBlocksByHeading(blocks, ['h2', 'h4']);
    const bannerDesc =
      blocks.find((b) => b.tag === 'p')?.text ?? '';

    return (
      <>
        <PageBanner
          breadcrumb="Paiements en ligne"
          eyebrow="MARNE LA VALEE BTS"
          title={blocks[0]?.text ?? current.title}
          description={bannerDesc}
          image={IMAGES.campusChamps}
          onBack={() => onNavigate('home')}
          meta={current.amount}
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPaymentOption(item.id);
                  setSubmittedNotice(null);
                }}
                className={`rounded-2xl border p-6 text-left transition-all cursor-pointer ${
                  paymentOption === item.id
                    ? 'border-[#14B4AC] bg-[#EEF8F7]'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <CreditCard
                    className={`h-5 w-5 ${idx === 2 ? 'text-[#DD5350]' : 'text-[#14B4AC]'}`}
                  />
                  <span
                    className={`text-xl font-bold tabular-nums ${
                      idx === 2 ? 'text-[#DD5350]' : 'text-[#0D8A84]'
                    }`}
                  >
                    {item.amount}
                  </span>
                </div>
                <div className="mt-3 font-display text-lg font-bold text-[#27293E]">
                  {item.title}
                </div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Exact Verbatim Sections */}
            <div className="lg:col-span-7 space-y-6">
              {sections.map((sec, sIdx) => (
                <section
                  key={sIdx}
                  className="rounded-2xl border border-slate-200/90 bg-white p-7 space-y-3"
                >
                  {sec.heading && (
                    <h2 className="font-display text-xl lg:text-2xl font-bold text-[#27293E]">
                      {sec.heading}
                    </h2>
                  )}
                  {sec.blocks.map((b, bi) => {
                    if (b.tag === 'h6') {
                      return (
                        <div key={bi} className="text-xs font-semibold text-[#0D8A84]">
                          {b.text}
                        </div>
                      );
                    }
                    if (b.tag === 'li') {
                      return (
                        <div
                          key={bi}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3B4E63]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#14B4AC] mt-0.5 shrink-0" />
                          <span>{b.text}</span>
                        </div>
                      );
                    }
                    return (
                      <RenderTextLines
                        key={bi}
                        text={b.text}
                        className="text-[15px] leading-[1.75] text-[#3B4E63]"
                      />
                    );
                  })}
                </section>
              ))}
            </div>

            {/* Online payment form */}
            <div className="lg:col-span-5 rounded-2xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-7">
              {submittedNotice ? (
                <div className="rounded-xl bg-white p-5 text-sm text-[#27293E] flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#0D8A84] shrink-0 mt-0.5" />
                  <span>{submittedNotice}</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) =>
                    handleGenericSubmit(
                      e,
                      `Demande de règlement enregistrée pour « ${current.title} » (${current.amount}). Le lien sécurisé et le reçu ont été envoyés à ${formState.email}.`
                    )
                  }
                  className="space-y-4"
                >
                  <h2 className="font-display text-xl font-bold text-[#27293E]">
                    {current.title} · {current.amount}
                  </h2>
                  <input
                    required
                    type="text"
                    placeholder="Nom et Prénom de l’étudiant"
                    value={formState.nom}
                    onChange={(e) => setFormState({ ...formState, nom: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Adresse email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#DD5350] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
                  >
                    payer en ligne ({current.amount})
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     11. ESPACE EN LIGNE
     ─────────────────────────────────────────────────────────────── */
  if (page === 'espace-en-ligne') {
    return (
      <>
        <PageBanner
          breadcrumb="Espace en ligne & E-learning"
          eyebrow="PLATEFORME NUMÉRIQUE"
          title="Espace en ligne · Plateforme E-learning"
          description="Accédez à vos cours numériques, devoirs corrigés et échanges directs avec votre professeur référent."
          image={IMAGES.campusDistance}
          onBack={() => onNavigate('home')}
        />
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
          <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8">
            <GraduationCap className="h-7 w-7 text-[#14B4AC] mb-3" />
            <h2 className="font-display text-2xl font-bold text-[#27293E]">Connexion E-learning</h2>
            <div className="mt-5 flex p-1 bg-[#EEF8F7] rounded-xl">
              <button
                type="button"
                onClick={() => setElearningTab('etudiant')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                  elearningTab === 'etudiant' ? 'bg-[#27293E] text-white shadow-sm' : 'text-slate-600'
                }`}
              >
                Espace Étudiant
              </button>
              <button
                type="button"
                onClick={() => setElearningTab('formateur')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                  elearningTab === 'formateur'
                    ? 'bg-[#14B4AC] text-white shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Professeur Référent
              </button>
            </div>
            {submittedNotice ? (
              <div className="mt-5 rounded-xl bg-[#E6F7F6] p-4 text-sm text-[#27293E]">
                {submittedNotice}
              </div>
            ) : (
              <form
                onSubmit={(e) =>
                  handleGenericSubmit(
                    e,
                    'Votre demande de lien de connexion sécurisé a été transmise à votre adresse académique.'
                  )
                }
                className="mt-5 space-y-4"
              >
                <input
                  required
                  type="email"
                  placeholder="Identifiant / Email académique"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                />
                <input
                  required
                  type="password"
                  placeholder="Mot de passe"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#27293E] py-3 text-sm font-semibold text-white hover:bg-[#14B4AC] transition-colors cursor-pointer"
                >
                  Se connecter à l’espace
                </button>
              </form>
            )}
          </div>
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     12. MENTIONS LÉGALES / CGV / COOKIES
     ─────────────────────────────────────────────────────────────── */
  if (page === 'legal') {
    return (
      <>
        <PageBanner
          breadcrumb="Informations légales"
          eyebrow="CADRE RÉGLEMENTAIRE"
          title="Conditions Générales de Vente & Politique des Cookies"
          description="Retrouvez les conditions générales d’inscription, modalités de remboursement et politique de confidentialité de MARNE LA VALLÉE BTS."
          image={IMAGES.heroCampus}
          onBack={() => onNavigate('home')}
        />
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-8 text-sm leading-relaxed text-[#3B4E63]">
            <section>
              <h2 className="font-display text-xl font-bold text-[#27293E]">
                Conditions Générales de Vente
              </h2>
              <p className="mt-2">
                MARNE LA VALLÉE BTS, situé au {SCHOOL_INFO.address}, propose des formations BTS en
                formation initiale, en alternance et à distance. Les frais d’inscription (1 000 €) ne
                sont pas remboursables et restent valables pour deux rentrées académiques. L’acompte
                de scolarité (minimum 1 000 €) est remboursable sur présentation d’un justificatif
                officiel de refus de visa.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#27293E]">
                Politique des Cookies
              </h2>
              <p className="mt-2">
                Ce site utilise exclusivement des traceurs techniques strictement nécessaires au bon
                fonctionnement de la navigation et des formulaires d’admission, sans suivi
                publicitaire tiers.
              </p>
            </section>
          </div>
        </div>
      </>
    );
  }

  /* ───────────────────────────────────────────────────────────────
     13. CONTACT (exact: contact)
     ─────────────────────────────────────────────────────────────── */
  const cBlocks = EXACT_PAGE_BLOCKS['contact'];

  return (
    <>
      <PageBanner
        breadcrumb="Contact"
        eyebrow={cBlocks[1]?.text ?? 'NOUS RENDRE VISITE'}
        title={cBlocks[0]?.text ?? 'Contactez-nous'}
        description={cBlocks[17]?.text ?? ''}
        image={IMAGES.campusChamps}
        onBack={() => onNavigate('home')}
        meta={cBlocks[8]?.text ?? SCHOOL_INFO.hours}
      />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs font-semibold text-[#0D8A84]">{cBlocks[9]?.text}</div>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#27293E]">
                {cBlocks[10]?.text}
              </h2>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-[#3B4E63]">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#14B4AC] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-[#27293E]">{cBlocks[1]?.text}</div>
                  <RenderTextLines text={cBlocks[2]?.text ?? ''} />
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Train className="h-4 w-4 text-[#14B4AC] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-[#27293E]">{cBlocks[3]?.text}</div>
                  <RenderTextLines text={cBlocks[4]?.text ?? ''} />
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#14B4AC] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-[#27293E]">{cBlocks[5]?.text}</div>
                  <p>{cBlocks[6]?.text}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#27293E] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-[#27293E]">{cBlocks[7]?.text}</div>
                  <p>{cBlocks[8]?.text}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#DD5350]/25 bg-[#FDF2F2] p-5">
                <Phone className="h-4 w-4 text-[#DD5350] mb-2" />
                <h3 className="font-display text-sm font-bold text-[#27293E]">
                  {cBlocks[11]?.text}
                </h3>
                <p className="mt-1.5 text-sm text-[#3B4E63] tabular-nums">{cBlocks[12]?.text}</p>
              </div>
              <div className="rounded-2xl border border-[#14B4AC]/30 bg-[#EEF8F7] p-5">
                <Phone className="h-4 w-4 text-[#0D8A84] mb-2" />
                <h3 className="font-display text-sm font-bold text-[#27293E]">
                  {cBlocks[13]?.text}
                </h3>
                <p className="mt-1.5 text-sm text-[#3B4E63] tabular-nums">{cBlocks[14]?.text}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-7 lg:p-9">
            <div className="text-xs font-semibold text-[#0D8A84]">{cBlocks[15]?.text}</div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#27293E]">
              {cBlocks[16]?.text}
            </h2>
            <p className="mt-2 text-sm text-[#4B5D70]">{cBlocks[17]?.text}</p>

            {submittedNotice ? (
              <div className="mt-5 rounded-xl bg-[#E6F7F6] p-5 text-sm text-[#27293E] flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#0D8A84] shrink-0 mt-0.5" />
                <span>{submittedNotice}</span>
              </div>
            ) : (
              <form
                onSubmit={(e) =>
                  handleGenericSubmit(
                    e,
                    `Votre message a bien été envoyé à ${SCHOOL_INFO.emailContact}. Notre équipe vous répondra dans les plus brefs délais.`
                  )
                }
                className="mt-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Nom"
                    value={formState.nom}
                    onChange={(e) => setFormState({ ...formState, nom: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Téléphone"
                  value={formState.telephone}
                  onChange={(e) => setFormState({ ...formState, telephone: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Votre question ou projet de formation..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#14B4AC] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#DD5350] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C3403D] transition-colors cursor-pointer"
                >
                  <span>Envoyer le message</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
