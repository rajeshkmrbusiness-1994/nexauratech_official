import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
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

export function HeroCarousel({ onSlideCta }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (paused) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [paused, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="top"
      className="bg-[#000000] text-white border-b border-slate-800/80"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Grand Centered Company Logo Stage over Live 3D Tech Animation */}
      <div className="relative overflow-hidden border-b border-slate-900 min-h-[280px] sm:min-h-[340px] lg:min-h-[370px] flex items-center justify-center">
        {/* Continuous Three.js 3D Tech Wave & Circuit Particle Animation */}
        <HeroTechBackdrop3D />

        {/* Subtle radial contrast vignette keeping centered logo razor sharp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 62% at 50% 48%, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.18) 65%, rgba(0, 0, 0, 0.85) 100%)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 flex flex-col items-center text-center">
          <img
            src={COMPANY_INFO.logo}
            alt="Nexaura Tech Official Logo"
            referrerPolicy="no-referrer"
            className="h-40 sm:h-52 lg:h-60 w-auto object-contain select-none mix-blend-screen"
          />

          <p className="mt-2 text-xs sm:text-sm font-medium tracking-wide text-slate-200">
            All Types of Software Testing
            <span aria-hidden="true" className="mx-2.5 text-sky-400/70">
              ·
            </span>
            Website Development
            <span aria-hidden="true" className="mx-2.5 text-violet-400/70">
              ·
            </span>
            Mobile App Development
          </p>
        </div>
      </div>

      {/* Full-Bleed 3D Tech Visual Marketing Carousel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-10 lg:pb-16">
        <div className="relative rounded-2xl overflow-hidden border border-slate-800/90 bg-[#050811] min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] flex items-end lg:items-center shadow-[0_24px_80px_-24px_rgba(37,99,235,0.3)]">
          {/* Animated 3D CGI Slide Background */}
          <div className="absolute inset-0 overflow-hidden">
            <ResilientImage
              key={activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.imageAlt}
              fallbackTitle={activeSlide.headline}
              darkSurface
              className="w-full h-full object-cover object-center animate-hero-zoom"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#02050B]/95 via-[#02050B]/75 to-[#02050B]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#02050B]/95 via-transparent to-[#02050B]/25" />
          </div>

          {/* Foreground Slide Copy & Actions */}
          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 pb-20 sm:pb-24 lg:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-medium text-sky-400 tracking-wide mb-3.5">
                {activeSlide.eyebrow}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.06] text-balance max-w-2xl"
                style={{ fontSize: 'clamp(2rem, 3.9vw, 3.45rem)' }}
              >
                {activeSlide.headline}
              </h1>

              <p className="mt-4 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-xl">
                {activeSlide.subheadline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSlideCta(activeSlide)}
                  className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-md transition-colors duration-150 ease-settle whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous slide"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-slate-950/85 hover:bg-slate-900 text-white border border-slate-700/90 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next slide"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-slate-950/85 hover:bg-slate-900 text-white border border-slate-700/90 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="bg-[#050914]/90 border border-slate-700/80 rounded-xl px-5 py-4 max-w-[260px]">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  {activeSlide.statValue}
                </p>
                <p className="mt-1 text-xs text-slate-300 leading-snug">
                  {activeSlide.statLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Interactive Slide Tabs with live progress bar */}
          <div className="absolute bottom-0 inset-x-0 z-10 border-t border-slate-800/90 bg-[#02050B]/92">
            {!paused && (
              <div
                key={`prog-${activeSlide.id}`}
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 animate-slide-progress"
              />
            )}
            <div className="px-4 sm:px-8 py-3 flex items-center justify-between gap-4 overflow-x-auto">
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
                      className={`min-h-9 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="font-mono mr-1.5 tabular-nums">0{idx + 1}.</span>
                      <span>{slide.shortTab}</span>
                    </button>
                  );
                })}
              </div>

              <span className="hidden md:inline text-xs font-mono text-slate-400 tabular-nums shrink-0">
                0{activeIndex + 1} / 0{total}
              </span>
            </div>
          </div>
        </div>

        {/* Clean 4-column trust strip below carousel */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-slate-900">
          {QUICK_TRUST_STRIP.map((item) => (
            <div key={item.value} className="space-y-1">
              <p className="font-display text-base sm:text-lg font-bold text-white">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
