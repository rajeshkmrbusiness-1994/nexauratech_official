import { useEffect, useState, type KeyboardEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_SLIDES,
  QUICK_TRUST_STRIP,
  type HeroSlide,
} from '../data/siteData';
import { HeroTechBackdrop3D } from './HeroTechBackdrop3D';
import { ResilientImage } from './ResilientImage';

interface HeroCarouselProps {
  onSlideCta: (slide: HeroSlide) => void;
}

const TOOL_MARQUEE_ITEMS = [
  'Playwright',
  'Cypress',
  'Selenium',
  'Appium',
  'Postman',
  'REST Assured',
  'k6 Load',
  'Apache JMeter',
  'Grafana',
  'OWASP ZAP',
  'Burp Suite',
  'React',
  'Next.js',
  'TypeScript',
  'Flutter',
  'React Native',
  'iOS & Android QA',
];

export function HeroCarousel({ onSlideCta }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const isPaused = hovered || userPaused;
  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  return (
    <section id="top" className="bg-[#000000] text-white border-b border-slate-800/80">
      {/* Grand Centered Company Logo Stage over Live 3D Particle Horizon */}
      <div className="relative overflow-hidden border-b border-slate-900 min-h-[300px] sm:min-h-[360px] lg:min-h-[410px] flex items-center justify-center">
        <HeroTechBackdrop3D />

        {/* Vibrant cyan-violet-fuchsia aurora bloom keeping live 3D waves visible behind the transparent logo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 62% at 22% 45%, rgba(14, 165, 233, 0.24) 0%, transparent 65%), radial-gradient(ellipse 46% 62% at 78% 45%, rgba(192, 38, 211, 0.22) 0%, transparent 65%), radial-gradient(ellipse 74% 76% at 50% 48%, rgba(56, 189, 248, 0.1) 0%, rgba(139, 92, 246, 0.08) 42%, rgba(0, 0, 0, 0.55) 85%, rgba(0, 0, 0, 0.88) 100%)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col items-center text-center">
          <img
            src={COMPANY_INFO.logo}
            alt="Nexaura Tech Official Logo"
            referrerPolicy="no-referrer"
            className="h-44 sm:h-56 lg:h-64 w-auto object-contain select-none drop-shadow-[0_0_32px_rgba(56,189,248,0.22)]"
          />

          <p className="mt-4 text-xs sm:text-sm font-medium tracking-wide text-slate-200">
            All Types of Software Testing
            <span aria-hidden="true" className="mx-2.5 text-sky-400/75">
              ·
            </span>
            Website Development
            <span aria-hidden="true" className="mx-2.5 text-violet-400/75">
              ·
            </span>
            Mobile App Development
          </p>
        </div>
      </div>

      {/* Full-Bleed Software Engineering Visual Carousel */}
      <div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-10 lg:pb-12"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onKeyDown={handleKeyDown}
        tabIndex={-1}
      >
        <div className="relative rounded-2xl overflow-hidden border border-sky-400/25 bg-[#040711] min-h-[470px] sm:min-h-[520px] lg:min-h-[560px] flex items-end lg:items-center shadow-[0_32px_100px_-28px_rgba(139,92,246,0.5)]">
          {/* Animated Software Engineering Slide Background */}
          <div className="absolute inset-0 overflow-hidden">
            <ResilientImage
              key={activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.imageAlt}
              fallbackTitle={activeSlide.headline}
              darkSurface
              className="w-full h-full object-cover object-center animate-hero-zoom"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#02050B]/95 via-[#02050B]/74 to-[#02050B]/18" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#02050B]/95 via-transparent to-[#02050B]/28" />
          </div>

          {/* Foreground Slide Copy & Actions */}
          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 pb-24 sm:pb-24 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div key={`copy-${activeSlide.id}`} className="lg:col-span-7 animate-hero-text">
              <p className="text-xs sm:text-sm font-medium text-sky-400 tracking-wide mb-3.5">
                {activeSlide.eyebrow}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.06] text-balance max-w-2xl"
                style={{ fontSize: 'clamp(2rem, 3.9vw, 3.5rem)' }}
              >
                {activeSlide.headline}
              </h1>

              <p className="mt-4 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-xl">
                {activeSlide.subheadline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onSlideCta(activeSlide)}
                  className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 hover:from-sky-400 hover:via-blue-500 hover:to-fuchsia-500 rounded-md shadow-[0_0_32px_-6px_rgba(56,189,248,0.65)] transition-all duration-150 ease-settle whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous slide"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-slate-950/75 backdrop-blur-md hover:bg-slate-900 text-white border border-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next slide"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-slate-950/75 backdrop-blur-md hover:bg-slate-900 text-white border border-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserPaused((p) => !p)}
                    aria-label={userPaused ? 'Resume slide rotation' : 'Pause slide rotation'}
                    aria-pressed={userPaused}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-slate-950/75 backdrop-blur-md hover:bg-slate-900 text-slate-200 hover:text-white border border-white/15 transition-colors cursor-pointer"
                  >
                    {userPaused ? (
                      <Play className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Pause className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <div
                key={`stat-${activeSlide.id}`}
                className="animate-hero-text bg-[#040814]/82 backdrop-blur-xl border border-white/[0.12] rounded-xl px-5 py-4 max-w-[270px]"
              >
                <p className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {activeSlide.statValue}
                </p>
                <p className="mt-1 text-xs text-slate-300 leading-snug">
                  {activeSlide.statLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Interactive Slide Tabs with vibrant live progress rail */}
          <div className="absolute bottom-0 inset-x-0 z-10 border-t border-white/[0.1] bg-[#02050B]/88 backdrop-blur-xl">
            <div className="h-[3px] w-full bg-slate-900 overflow-hidden">
              {!isPaused && (
                <div
                  key={`prog-${activeSlide.id}`}
                  aria-hidden="true"
                  className="h-full w-full bg-gradient-to-r from-sky-400 via-indigo-500 to-fuchsia-500 animate-slide-progress"
                />
              )}
            </div>
            <div className="px-4 sm:px-8 py-3 flex items-center justify-between gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div
                className="flex items-center gap-2 sm:gap-3"
                role="tablist"
                aria-label="Hero showcase slides"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`min-h-9 px-3.5 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 text-white shadow-[0_0_22px_-4px_rgba(168,85,247,0.7)]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="font-mono mr-1.5 tabular-nums">0{idx + 1}.</span>
                      <span>{slide.shortTab}</span>
                    </button>
                  );
                })}
              </div>

              <span className="hidden md:inline text-xs font-mono text-sky-300 tabular-nums shrink-0">
                0{activeIndex + 1} / 0{total}
              </span>
            </div>
          </div>
        </div>

        {/* Clean 4-column color-accented trust strip below carousel */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-slate-900">
          {QUICK_TRUST_STRIP.map((item, idx) => {
            const accents = [
              'text-sky-300',
              'text-indigo-300',
              'text-fuchsia-300',
              'text-emerald-300',
            ];
            return (
              <div key={item.value} className="space-y-1">
                <p className={`font-display text-base sm:text-lg font-bold ${accents[idx % accents.length]}`}>
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-400">{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Smooth Engineering Stack Marquee Strip (real tools only, pauses on hover) */}
      <div className="border-t border-indigo-500/20 bg-gradient-to-r from-[#040918] via-[#09081c] to-[#040918] py-4 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-10">
          {[...TOOL_MARQUEE_ITEMS, ...TOOL_MARQUEE_ITEMS].map((tool, index) => (
            <span
              key={`${tool}-${index}`}
              className="text-xs sm:text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 flex items-center gap-10"
            >
              <span>{tool}</span>
              <span
                aria-hidden="true"
                className={
                  index % 3 === 0
                    ? 'text-sky-400'
                    : index % 3 === 1
                    ? 'text-violet-400'
                    : 'text-fuchsia-400'
                }
              >
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
