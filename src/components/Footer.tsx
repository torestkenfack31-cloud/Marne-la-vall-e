import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PageId, SCHOOL_INFO } from '../data/schoolData';

interface FooterProps {
  onNavigate: (page: PageId, opts?: { tab?: string }) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#27293E] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand + About */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" compact />
            <p className="text-sm leading-relaxed text-white/75">
              MARNE LA VALLÉE BTS est un établissement d’enseignement supérieur spécialisé dans les formations BTS (Brevet de Technicien Supérieur), accessibles après le baccalauréat et reconnues par l’État.
            </p>
            <div className="pt-2">
              <div className="text-xs font-semibold text-[#14B4AC]">Suivez-nous sur les réseaux sociaux</div>
              <div className="mt-2 flex flex-wrap gap-3 text-xs text-white/80">
                {['Facebook', 'Instagram', 'LinkedIn', 'Twitter', 'YouTube'].map((network) => (
                  <a
                    key={network}
                    href="#reseaux"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="hover:text-[#14B4AC] transition-colors"
                  >
                    {network}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Informations & Campus */}
          <div className="lg:col-span-4 space-y-3 text-sm text-white/80">
            <h3 className="font-display text-base font-bold text-white">Informations & Nos Campus</h3>
            <p>{SCHOOL_INFO.address}</p>
            <p className="tabular-nums">{SCHOOL_INFO.phonesShort}</p>
            <p>
              {SCHOOL_INFO.emailContact} / {SCHOOL_INFO.emailAdmission}
            </p>
            <p>{SCHOOL_INFO.hours}</p>
            <div className="pt-2 space-y-1 text-xs text-white/70">
              <p>
                <strong className="text-white/95">Campus de Champs-sur-Marne :</strong> 14 Rue Albert Einstein, 77420 Champs-sur-Marne, France.
              </p>
              <p>
                <strong className="text-white/95">Notre Campus à Distance :</strong> une fois inscrit, vous recevrez par la poste vos premiers supports de cours.
              </p>
            </div>
          </div>

          {/* Col 3: Plateformes & Services Admissions */}
          <div className="lg:col-span-2 space-y-3 text-sm text-white/80">
            <h3 className="font-display text-base font-bold text-white">Nos Plateformes</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('espace-en-ligne')}
                  className="hover:text-[#14B4AC] transition-colors cursor-pointer"
                >
                  Espace en ligne
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('espace-en-ligne')}
                  className="hover:text-[#14B4AC] transition-colors cursor-pointer"
                >
                  Plateforme E-learning
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tarifs')}
                  className="hover:text-[#14B4AC] transition-colors cursor-pointer"
                >
                  Tarifs et financements
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('espace-info')}
                  className="hover:text-[#14B4AC] transition-colors cursor-pointer"
                >
                  Les 14 missions d’un CFA
                </button>
              </li>
            </ul>

            <h3 className="font-display text-base font-bold text-white pt-3">Services Admissions</h3>
            <div className="text-xs space-y-1 text-white/75 tabular-nums">
              <p>Hors de France : {SCHOOL_INFO.phoneAbroad}</p>
              <p>En France : {SCHOOL_INFO.phoneFrance}</p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="mt-1 inline-block text-[#DD5350] hover:text-[#14B4AC] transition-colors font-semibold cursor-pointer"
              >
                Plus d’Infos ? Contactez-nous
              </button>
            </div>
          </div>

          {/* Col 4: Accès et transports */}
          <div className="lg:col-span-2 space-y-3 text-xs text-white/80">
            <h3 className="font-display text-base font-bold text-white">Accès et transports</h3>
            {SCHOOL_INFO.transport.map((t) => (
              <p key={t.mode} className="leading-relaxed">
                <strong className="text-white">{t.mode}.</strong> {t.detail}
              </p>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <div className="flex flex-wrap items-center gap-4">
            <span>© 2026 MARNE LA VALEE BTS- All rights reserved</span>
            <button
              type="button"
              onClick={() => onNavigate('legal')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Conditions Générale de Vente
            </button>
            <button
              type="button"
              onClick={() => onNavigate('legal')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Politique des Cookies
            </button>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#14B4AC] transition-colors cursor-pointer"
          >
            <span>Défiler vers le haut</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
