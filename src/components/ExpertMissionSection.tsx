import { useEffect, useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import {
  ASSETS,
  COMPANY_INFO,
  STUDIO_GALLERY_ITEMS,
  type StudioGalleryItem,
} from '../data/siteData';
import { handleSpotlightMove } from '../utils/spotlight';
import { ResilientImage } from './ResilientImage';

interface ExpertMissionSectionProps {
  onGetQuoteClick: () => void;
}

const MISSION_PILLARS = [
  {
    index: '01.',
    title: 'Quality First',
    detail: 'Structured manual, automation, API, load, and security checks built into every release.',
  },
  {
    index: '02.',
    title: 'Design That Converts',
    detail: 'Modern business websites and mobile apps engineered for clarity, speed, and trust.',
  },
  {
    index: '03.',
    title: 'End-to-End Care',
    detail: 'From planning and development to real-device verification and smooth handover.',
  },
];

export function ExpertMissionSection({ onGetQuoteClick }: ExpertMissionSectionProps) {
  const [lightboxItem, setLightboxItem] = useState<StudioGalleryItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  return (
    <section
      id="about"
      className="relative bg-[#03060E] bg-aura-mesh text-slate-100 border-b border-indigo-500/20 overflow-hidden"
    >
      {/* 1. Expert Software Testing Solutions Full-Width Editorial Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-22">
        <div className="relative rounded-2xl overflow-hidden border border-white/[0.1] min-h-[380px] sm:min-h-[430px] flex items-center justify-center shadow-[0_32px_90px_-32px_rgba(37,99,235,0.4)]">
          <ResilientImage
            src={ASSETS.expertBanner}
            alt="Nexaura Tech engineering and software testing team collaborating inside a modern studio"
            fallbackTitle="Expert Software Testing Solutions"
            darkSurface
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#02050B]/74" />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 75% at 50% 50%, rgba(2, 5, 11, 0.35) 0%, rgba(2, 5, 11, 0.88) 100%)',
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto px-6 py-12 text-center flex flex-col items-center">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-sky-300">
              {COMPANY_INFO.name}
            </p>

            <h2
              className="mt-3 font-display font-bold tracking-tight text-white leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2rem, 4.1vw, 3.35rem)' }}
            >
              Expert Software Testing &amp;{' '}
              <span className="text-nexaura-gradient">
                Digital Engineering Solutions
              </span>
            </h2>

            <div
              aria-hidden="true"
              className="mt-5 h-[3px] w-32 rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-fuchsia-500"
            />

            <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed">
              Quality software testing for robust applications, paired with custom websites and
              mobile apps engineered to represent your business at its best.
            </p>

            <button
              type="button"
              onClick={onGetQuoteClick}
              className="mt-8 inline-flex items-center justify-center gap-2 min-h-12 px-7 py-3 text-sm font-semibold text-white bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 hover:from-sky-400 hover:via-blue-500 hover:to-fuchsia-500 rounded-md shadow-[0_0_32px_-6px_rgba(168,85,247,0.68)] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. About Nexaura Tech — Our Mission Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-800/90">
          <p className="text-sm font-medium text-sky-400">About {COMPANY_INFO.name}</p>
          <p className="text-xs font-mono text-slate-400 tabular-nums">
            GST Registered · {COMPANY_INFO.gstin}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Sculptural Obsidian Glass Checkmark Shield */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-square rounded-2xl overflow-hidden bg-[#03060E] border border-white/[0.08] p-4 flex items-center justify-center shadow-[0_28px_72px_-28px_rgba(56,189,248,0.3)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.16), rgba(168, 85, 247, 0.1) 45%, transparent 72%)',
                }}
              />
              <ResilientImage
                src={ASSETS.missionShield}
                alt="Nexaura Tech glass shield and precision checkmark symbol"
                fallbackTitle="Our Mission"
                darkSurface
                className="relative z-10 w-full h-full object-contain mix-blend-lighten transition-transform duration-500 ease-settle hover:scale-[1.04]"
              />
            </div>
          </div>

          {/* Right: Our Mission Statement & Unboxed Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Our Mission
              </h3>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                At <span className="text-white font-semibold">{COMPANY_INFO.name}</span>, our
                mission is to inspire confidence through testing and thoughtful engineering. We
                deliver high-quality software testing solutions alongside modern business websites
                and mobile apps that ensure robustness, usability, and lasting reliability.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {MISSION_PILLARS.map((pillar, idx) => {
                const indexColors = ['text-sky-400', 'text-violet-400', 'text-fuchsia-400'];
                return (
                  <div key={pillar.title} className="space-y-1.5">
                    <p
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        indexColors[idx % indexColors.length]
                      }`}
                    >
                      {pillar.index}
                    </p>
                    <p className="font-display text-base font-bold text-white">
                      {pillar.title}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Modern 3-Panel Studio Showcase Gallery */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {STUDIO_GALLERY_ITEMS.map((item, idx) => {
            const labelColors = ['text-sky-400', 'text-violet-400', 'text-emerald-400'];
            const topBars = [
              'from-sky-400 to-blue-500',
              'from-violet-400 to-fuchsia-500',
              'from-emerald-400 to-cyan-400',
            ];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                onPointerMove={handleSpotlightMove}
                className="spotlight-card spotlight-border group text-left rounded-2xl bg-[#070C18] border border-white/[0.1] overflow-hidden flex flex-col justify-between transition-transform duration-200 ease-settle hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative z-10 w-full">
                  <div
                    aria-hidden="true"
                    className={`h-[3px] w-full bg-gradient-to-r ${topBars[idx % topBars.length]}`}
                  />
                  <div className="relative aspect-[16/10] bg-black overflow-hidden border-b border-white/[0.06]">
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      darkSurface
                      className="w-full h-full object-cover transition-transform duration-500 ease-settle group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070C18]/90 via-transparent to-black/15" />
                    <span
                      aria-hidden="true"
                      className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-md bg-black/60 backdrop-blur-md border border-white/15 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className={`text-xs font-medium ${labelColors[idx % labelColors.length]}`}>
                      {item.label}
                    </p>
                    <h4 className="mt-1.5 font-display text-lg font-bold text-white tracking-tight">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox Modal for Gallery Frames */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="animate-modal-rise w-full max-w-4xl bg-[#070C18] border border-white/[0.12] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-black overflow-hidden">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                fallbackTitle={lightboxItem.title}
                darkSurface
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-md bg-black/70 backdrop-blur-md border border-white/15 text-slate-200 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.08]">
              <div>
                <p className="text-xs font-medium text-sky-400">{lightboxItem.label}</p>
                <h4
                  id="gallery-lightbox-title"
                  className="mt-1 font-display text-xl font-bold text-white"
                >
                  {lightboxItem.title}
                </h4>
                <p className="mt-1 text-sm text-slate-300">{lightboxItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxItem(null);
                  onGetQuoteClick();
                }}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
