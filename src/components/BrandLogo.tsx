import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

/**
 * Architectural vector mark faithful to the MARNE LA VALLEE BTS logo:
 * - Mortarboard crest
 * - "MARNE LA VALLEE" in Libre Caslon Text (logo serif)
 * - Geometric "BTS" monogram strip
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', compact = false }) => {
  const ink = variant === 'light' ? '#FFFFFF' : '#27293E';
  const crestTeal = '#14B4AC';
  const crestCoral = '#DD5350';
  const crestDark = variant === 'light' ? '#FFFFFF' : '#27293E';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <polygon points="32,8 4,21 32,33" fill={crestDark} />
        <polygon points="32,8 60,21 32,33" fill={crestTeal} />
        <path
          d="M16 27.5V35.5C16 35.5 23 39.5 32 45C41 39.5 48 35.5 48 35.5V27.5L44.5 29.2V34.1C40.2 36.4 35.6 39.1 32 41.3C28.4 39.1 23.8 36.4 19.5 34.1V29.2L16 27.5Z"
          fill={crestDark}
        />
        <line x1="42" y1="29" x2="42" y2="43" stroke={crestCoral} strokeWidth="2" strokeLinecap="round" />
        <rect x="39.5" y="42.5" width="5" height="7" rx="2.5" fill={crestCoral} />
        <rect x="6" y="51" width="17" height="9" rx="1.5" fill={crestDark} />
        <rect x="23.5" y="51" width="17" height="9" rx="1.5" fill={crestTeal} />
        <rect x="41" y="51" width="17" height="9" rx="1.5" fill={crestCoral} />
        <text x="14.5" y="57.6" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          B
        </text>
        <text x="32" y="57.6" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          T
        </text>
        <text x="49.5" y="57.6" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          S
        </text>
      </svg>
      <span
        className="font-display text-[15px] sm:text-[17px] font-bold tracking-[0.04em] leading-none"
        style={{ color: ink }}
      >
        MARNE LA VALLÉE BTS
      </span>
    </span>
  );
};
