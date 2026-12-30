import { useId } from 'react';
import { COMPANY_INFO } from '../data/siteData';

export function DunsSealEmblem({ className = 'w-[104px] h-[94px]' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const rimId = `dunsRim-${uid}`;
  const ampId = `dunsAmp-${uid}`;
  const bannerId = `dunsBanner-${uid}`;
  const arcId = `dunsArc-${uid}`;

  return (
    <svg
      viewBox="0 0 140 126"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Dun & Bradstreet D-U-N-S Registered Seal ${COMPANY_INFO.duns}`}
    >
      <defs>
        <linearGradient id={rimId} x1="12" y1="8" x2="128" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="52%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
        <linearGradient id={ampId} x1="48" y1="30" x2="92" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#E879F9" />
        </linearGradient>
        <linearGradient id={bannerId} x1="10" y1="78" x2="130" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#082442" />
          <stop offset="52%" stopColor="#121E4A" />
          <stop offset="100%" stopColor="#261348" />
        </linearGradient>
        <path
          id={arcId}
          d="M 27 64 A 43 43 0 1 1 113 64"
          fill="none"
        />
      </defs>

      {/* Outer crisp ring glow matching dark obsidian theme */}
      <circle
        cx="70"
        cy="56"
        r="50"
        fill="#071024"
        stroke={`url(#${rimId})`}
        strokeWidth="3.5"
      />
      <circle
        cx="70"
        cy="56"
        r="34"
        fill="#0A1733"
        stroke="rgba(56, 189, 248, 0.28)"
        strokeWidth="1.2"
      />

      {/* Curved upper arc text */}
      <text
        fill="#E0F2FE"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontSize="8.8"
        fontWeight="700"
        letterSpacing="1.15"
      >
        <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
          DUN &amp; BRADSTREET
        </textPath>
      </text>

      {/* Iconic stylized ampersand centerpiece */}
      <text
        x="70"
        y="71"
        textAnchor="middle"
        fill={`url(#${ampId})`}
        fontFamily="Plus Jakarta Sans, Georgia, serif"
        fontSize="49"
        fontWeight="700"
      >
        &amp;
      </text>

      {/* Lower overlapping D-U-N-S REGISTERED banner */}
      <rect
        x="10"
        y="78"
        width="120"
        height="42"
        rx="10"
        fill={`url(#${bannerId})`}
        stroke={`url(#${rimId})`}
        strokeWidth="2.8"
      />
      <rect
        x="15"
        y="83"
        width="110"
        height="32"
        rx="6"
        fill="none"
        stroke="rgba(255, 255, 255, 0.14)"
        strokeWidth="0.9"
      />

      <text
        x="70"
        y="97.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontSize="12.5"
        fontWeight="800"
        letterSpacing="1.1"
      >
        D-U-N-S
        <tspan fontSize="7" dy="-4" dx="0.8">
          &reg;
        </tspan>
      </text>
      <text
        x="70"
        y="110.5"
        textAnchor="middle"
        fill="#BAE6FD"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontSize="9.8"
        fontWeight="700"
        letterSpacing="1.25"
      >
        REGISTERED
        <tspan fontSize="5.5" dy="-3.5" dx="0.5">
          &trade;
        </tspan>
      </text>
    </svg>
  );
}

export function TrustSealsStrip() {
  return (
    <div
      aria-label={`Make in India and D-U-N-S Registered Number ${COMPANY_INFO.duns}`}
      className="relative overflow-hidden rounded-2xl bg-[#090F1E]/95 backdrop-blur-xl border border-white/[0.08] px-5 py-5 sm:px-7 sm:py-5 shadow-[0_24px_60px_-24px_rgba(56,189,248,0.32)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 via-indigo-500 to-fuchsia-500 opacity-80"
      />
      <div className="flex flex-col sm:flex-row items-center justify-around gap-6 sm:gap-8">
        {/* Make in India Lion — recolored to match site cyan-indigo-violet palette */}
        <div className="flex flex-col items-center gap-1.5">
          <img
            src="/assets/aistudio/make_in_india_matched.png"
            alt="Make in India"
            referrerPolicy="no-referrer"
            className="h-14 sm:h-16 w-auto object-contain select-none drop-shadow-[0_0_16px_rgba(56,189,248,0.28)]"
          />
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
            Proudly Built in India
          </span>
        </div>

        <span
          aria-hidden="true"
          className="hidden sm:block h-20 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent"
        />

        {/* Dun & Bradstreet D-U-N-S Registered Seal + Number */}
        <div className="flex items-center gap-4">
          <DunsSealEmblem className="w-[96px] h-[86px] sm:w-[106px] sm:h-[95px] shrink-0 drop-shadow-[0_0_22px_rgba(99,102,241,0.35)]" />
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-sky-300">
              Verified Business
            </span>
            <span className="mt-0.5 text-xs font-medium text-slate-300">
              D-U-N-S<sup className="text-[8px]">&reg;</sup> Number
            </span>
            <span className="mt-0.5 font-mono text-base sm:text-lg font-bold text-white tabular-nums tracking-wider">
              {COMPANY_INFO.duns}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
