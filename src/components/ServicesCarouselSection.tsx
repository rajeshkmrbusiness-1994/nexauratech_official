import { useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICE_ITEMS, type ServiceGroup } from '../data/siteData';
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
  const trackRef = useRef<HTMLDivElement | null>(null);

  const visibleItems =
    activeGroup === 'all'
      ? SERVICE_ITEMS
      : SERVICE_ITEMS.filter((item) => item.group === activeGroup);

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
      className="py-16 lg:py-24 bg-[#060913] text-slate-100 border-b border-slate-800/90"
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
              className="inline-flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg"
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
                    className={`min-h-10 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white'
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
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-slate-900 border border-slate-700 text-slate-200 hover:border-blue-500 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('next')}
                aria-label="Scroll services right"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-slate-900 border border-slate-700 text-slate-200 hover:border-blue-500 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal 3D Visual Services Carousel */}
        <div
          ref={trackRef}
          className="mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visibleItems.map((item, idx) => {
            const isSelected = selectedServices.includes(item.title);
            return (
              <article
                key={item.id}
                className="group snap-start shrink-0 w-[86vw] sm:w-[360px] lg:w-[385px] bg-[#0B1120] border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-blue-500/70 transition-colors duration-200"
              >
                <div>
                  <div className="relative aspect-[16/9] bg-black overflow-hidden border-b border-slate-800/80">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      darkSurface
                      className="w-full h-full object-cover transition-transform duration-300 ease-settle group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-black/20" />
                    <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs text-slate-200">
                      <span className="font-mono tabular-nums text-sky-300">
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
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-slate-400 truncate">
                    {item.tools}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectService(item.title)}
                    className={`inline-flex items-center gap-1.5 min-h-10 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                        : 'bg-blue-600 text-white hover:bg-blue-500'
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
    </section>
  );
}
