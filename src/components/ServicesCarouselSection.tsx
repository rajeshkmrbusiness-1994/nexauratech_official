import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
} from 'lucide-react';
import { SERVICE_ITEMS, type ServiceGroup, type ServiceSlideItem } from '../data/siteData';
import { handleSpotlightMove } from '../utils/spotlight';
import { ResilientImage } from './ResilientImage';

interface ServicesCarouselSectionProps {
  selectedServices: string[];
  onSelectService: (serviceTitle: string) => void;
}

const FILTER_TABS: { id: ServiceGroup; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'testing', label: 'All Testing Types' },
  { id: 'development', label: 'Web & App Dev' },
];

export function ServicesCarouselSection({
  selectedServices,
  onSelectService,
}: ServicesCarouselSectionProps) {
  const [activeGroup, setActiveGroup] = useState<ServiceGroup>('all');
  const [detailItem, setDetailItem] = useState<ServiceSlideItem | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const visibleItems =
    activeGroup === 'all'
      ? SERVICE_ITEMS
      : SERVICE_ITEMS.filter((item) => item.group === activeGroup);

  useEffect(() => {
    if (!detailItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailItem]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const container = trackRef.current;
    if (!container) return;
    const step = Math.min(container.clientWidth * 0.85, 420);
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="services"
      className="relative py-18 lg:py-24 bg-[#060913] bg-aura-mesh text-slate-100 border-b border-indigo-500/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header + Tabs + Carousel Arrows */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-sky-400 mb-2">
              Core Services · Testing &amp; Engineering
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              All types of software testing, plus web &amp; mobile app development.
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
            <div
              role="tablist"
              aria-label="Filter core services"
              className="inline-flex items-center gap-1 p-1 bg-[#0B1120] border border-white/[0.08] rounded-xl"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveGroup(tab.id);
                      if (trackRef.current) {
                        trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                      }
                    }}
                    className={`min-h-10 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 text-white shadow-[0_0_22px_-4px_rgba(168,85,247,0.65)]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack('prev')}
                aria-label="Scroll services left"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#0B1120] border border-white/[0.1] text-slate-200 hover:border-sky-400/70 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('next')}
                aria-label="Scroll services right"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#0B1120] border border-white/[0.1] text-slate-200 hover:border-sky-400/70 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Spotlight Services Carousel */}
        <div
          ref={trackRef}
          className="mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visibleItems.map((item, idx) => {
            const isSelected = selectedServices.includes(item.title);
            const cardAccents = [
              { bar: 'from-sky-400 to-blue-500', text: 'text-sky-300', btn: 'from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500' },
              { bar: 'from-blue-400 to-indigo-500', text: 'text-indigo-300', btn: 'from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500' },
              { bar: 'from-violet-400 to-purple-500', text: 'text-violet-300', btn: 'from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500' },
              { bar: 'from-fuchsia-400 to-pink-500', text: 'text-fuchsia-300', btn: 'from-fuchsia-600 to-pink-600 hover:from-fuchsia-500 hover:to-pink-500' },
              { bar: 'from-emerald-400 to-cyan-400', text: 'text-emerald-300', btn: 'from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500' },
              { bar: 'from-cyan-400 to-violet-500', text: 'text-cyan-300', btn: 'from-sky-500 to-violet-600 hover:from-sky-400 hover:to-violet-500' },
              { bar: 'from-indigo-400 to-fuchsia-500', text: 'text-pink-300', btn: 'from-indigo-600 to-fuchsia-600 hover:from-indigo-500 hover:to-fuchsia-500' },
            ];
            const accent = cardAccents[idx % cardAccents.length];
            return (
              <article
                key={item.id}
                onPointerMove={handleSpotlightMove}
                className="spotlight-card spotlight-border group snap-start shrink-0 w-[86vw] sm:w-[360px] lg:w-[390px] bg-[#0B1120] border border-white/[0.1] rounded-2xl flex flex-col justify-between transition-transform duration-200 ease-settle hover:-translate-y-1"
              >
                <div className="relative z-10">
                  <div
                    aria-hidden="true"
                    className={`h-[3px] w-full bg-gradient-to-r ${accent.bar}`}
                  />
                  <div className="relative aspect-[16/9] bg-black overflow-hidden border-b border-white/[0.06]">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      darkSurface
                      className="w-full h-full object-cover transition-transform duration-500 ease-settle group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-black/20" />
                    <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs text-slate-200">
                      <span className={`font-mono tabular-nums ${accent.text}`}>
                        0{idx + 1} · {item.groupLabel}
                      </span>
                      <span className="font-mono tabular-nums text-slate-300">
                        {item.focusLabel}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {item.shortPitch}
                    </p>
                    <p className="mt-3.5 text-xs font-mono text-slate-400 truncate">
                      {item.tools}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 px-6 pb-6 pt-4 border-t border-white/[0.06] flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDetailItem(item)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-10 px-3.5 py-2 text-xs font-medium text-slate-200 bg-slate-900/90 border border-white/[0.1] hover:border-slate-500 hover:text-white rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectService(item.title)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-10 px-4 py-2 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                        : `bg-gradient-to-r ${accent.btn} text-white`
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Selected</span>
                      </>
                    ) : (
                      <>
                        <span>Get Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Service Blueprint Modal */}
      {detailItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-blueprint-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setDetailItem(null)}
        >
          <div
            className="animate-modal-rise w-full max-w-2xl bg-[#090F1E] border border-white/[0.12] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[21/9] bg-black overflow-hidden border-b border-white/[0.08]">
              <ResilientImage
                src={detailItem.image}
                alt={detailItem.imageAlt}
                fallbackTitle={detailItem.title}
                darkSurface
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090F1E] via-[#090F1E]/35 to-black/25" />
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-md bg-black/70 backdrop-blur-md border border-white/15 text-slate-200 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <p className="text-xs font-mono text-sky-300">
                  {detailItem.groupLabel} · {detailItem.focusLabel}
                </p>
                <h3
                  id="service-blueprint-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white"
                >
                  {detailItem.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-6">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {detailItem.shortPitch}
              </p>

              <div>
                <p className="text-xs font-medium text-sky-400 mb-3">
                  What You Receive
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {detailItem.deliverables.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs font-mono text-slate-400">{detailItem.tools}</p>
                <button
                  type="button"
                  onClick={() => {
                    const title = detailItem.title;
                    setDetailItem(null);
                    onSelectService(title);
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-sky-500 hover:to-blue-600 rounded-md transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Include in My Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
