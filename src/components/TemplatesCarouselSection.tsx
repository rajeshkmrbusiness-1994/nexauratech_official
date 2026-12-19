import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import {
  BUSINESS_TEMPLATES,
  TEMPLATE_CATEGORIES,
  type BusinessTemplate,
  type TemplateCategory,
} from '../data/siteData';
import { handleSpotlightMove } from '../utils/spotlight';
import { ResilientImage } from './ResilientImage';

interface TemplatesCarouselSectionProps {
  selectedTemplateName: string | null;
  onSelectTemplate: (templateName: string) => void;
}

const PREVIEW_THEME_SWATCHES = [
  { id: 'cobalt', label: 'Cobalt Blue', hex: '#2563EB' },
  { id: 'violet', label: 'Royal Violet', hex: '#7C3AED' },
  { id: 'emerald', label: 'Emerald', hex: '#0F766E' },
  { id: 'amber', label: 'Warm Amber', hex: '#B45309' },
];

export function TemplatesCarouselSection({
  selectedTemplateName,
  onSelectTemplate,
}: TemplatesCarouselSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TemplateCategory>('all');
  const [previewTemplate, setPreviewTemplate] = useState<BusinessTemplate | null>(null);
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [previewAccent, setPreviewAccent] = useState<string>('#2563EB');
  const trackRef = useRef<HTMLDivElement | null>(null);

  const visibleTemplates =
    activeCategory === 'all'
      ? BUSINESS_TEMPLATES
      : BUSINESS_TEMPLATES.filter((tpl) => tpl.category === activeCategory);

  useEffect(() => {
    if (!previewTemplate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewTemplate(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewTemplate]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const container = trackRef.current;
    if (!container) return;
    const step = Math.min(container.clientWidth * 0.85, 460);
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const openPreview = (tpl: BusinessTemplate) => {
    setPreviewViewport('desktop');
    setPreviewAccent(tpl.accentHex);
    setPreviewTemplate(tpl);
  };

  return (
    <section
      id="templates"
      className="py-18 lg:py-24 bg-[#080D1C] bg-aura-mesh text-white border-b border-indigo-500/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Category Filters + Carousel Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-sky-400 mb-2">
              Readymade Business Templates · Desktop &amp; Mobile Ready
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Launch your business website fast with studio-crafted templates.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Every template is customized with your logo, colors, domain, and WhatsApp/lead
              forms—and QA-verified across desktop and mobile before handover.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
            <div
              role="tablist"
              aria-label="Filter business templates"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg"
            >
              {TEMPLATE_CATEGORIES.map((category) => {
                const active = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveCategory(category.id);
                      if (trackRef.current) {
                        trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                      }
                    }}
                    className={`min-h-9 px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 text-white shadow-[0_0_20px_-4px_rgba(168,85,247,0.6)]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack('prev')}
                aria-label="Scroll templates left"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-slate-900 border border-slate-700 text-slate-200 hover:border-blue-500 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('next')}
                aria-label="Scroll templates right"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-slate-900 border border-slate-700 text-slate-200 hover:border-blue-500 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* High-Craft Dual-Device Mockup Template Carousel */}
        <div
          ref={trackRef}
          className="mt-10 flex gap-7 overflow-x-auto pb-5 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visibleTemplates.map((tpl) => {
            const isSelected = selectedTemplateName === tpl.name;
            const domainSlug = `${tpl.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.com`;

            return (
              <article
                key={tpl.id}
                onPointerMove={handleSpotlightMove}
                className="spotlight-card spotlight-border group snap-start shrink-0 w-[88vw] sm:w-[410px] lg:w-[430px] bg-[#0E1528] border border-white/[0.08] rounded-2xl flex flex-col justify-between transition-transform duration-200 ease-settle hover:-translate-y-1.5"
              >
                <div className="relative z-10">
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full"
                    style={{
                      background: `linear-gradient(90deg, ${tpl.accentHex}, #38bdf8, #a855f7)`,
                    }}
                  />
                  {/* Realistic Desktop Browser + Floating Mobile Phone Dual-Mockup Stage */}
                  <div className="relative p-5 pb-7 bg-gradient-to-br from-[#0B1224] via-[#111B33] to-[#0A0F1D] border-b border-slate-800/90 overflow-hidden">
                    {/* Vibrant brand accent top-right glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 w-52 h-52 rounded-full opacity-45 blur-2xl"
                      style={{ backgroundColor: tpl.accentHex }}
                    />

                    {/* Desktop Browser Frame */}
                    <div className="relative rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 shadow-xl transition-transform duration-300 ease-settle group-hover:scale-[1.015]">
                      {/* Browser Top Chrome */}
                      <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-slate-600" />
                          <span className="w-2 h-2 rounded-full bg-slate-600" />
                          <span className="w-2 h-2 rounded-full bg-slate-600" />
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 truncate max-w-[200px]">
                          https://{domainSlug}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">HTTPS</span>
                      </div>

                      {/* Browser Viewport Preview */}
                      <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
                        <ResilientImage
                          src={tpl.image}
                          alt={`${tpl.name} desktop website preview`}
                          fallbackTitle={tpl.name}
                          darkSurface
                          className="w-full h-full object-cover transition-transform duration-500 ease-settle group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                        <div className="absolute bottom-3 left-3.5 right-24">
                          <p className="font-display text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2">
                            {tpl.previewHeroHeadline}
                          </p>
                          <span
                            className="mt-2 inline-block px-2.5 py-1 text-[10px] font-semibold text-white rounded"
                            style={{ backgroundColor: tpl.accentHex }}
                          >
                            {tpl.previewCta}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Floating Mobile Phone Preview overlapping bottom-right */}
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute bottom-3 right-4 w-[82px] rounded-xl overflow-hidden border-2 border-slate-700 bg-slate-950 shadow-2xl transition-transform duration-300 ease-settle group-hover:-translate-y-1.5"
                    >
                      <div className="h-2.5 bg-slate-900 flex items-center justify-center">
                        <span className="w-6 h-1 rounded-full bg-slate-700" />
                      </div>
                      <div className="relative aspect-[9/15]">
                        <ResilientImage
                          src={tpl.image}
                          alt=""
                          fallbackTitle={tpl.name}
                          darkSurface
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex items-end p-1.5">
                          <span
                            className="w-full text-center py-0.5 text-[7px] font-semibold text-white rounded-sm truncate"
                            style={{ backgroundColor: tpl.accentHex }}
                          >
                            {tpl.previewCta}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Clean Template Copy & Specs */}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                      <span className="text-sky-400 font-medium">{tpl.categoryLabel}</span>
                      <span className="font-mono tabular-nums">
                        {tpl.pagesIncluded} · {tpl.scopeBadge}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white">
                      {tpl.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {tpl.tagline}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-800/90 grid grid-cols-3 gap-2 text-[11px] text-slate-400">
                      {tpl.previewSections.map((sec) => (
                        <span key={sec.label} className="truncate font-medium text-slate-300">
                          · {sec.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="relative z-10 px-6 pb-6 pt-3 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openPreview(tpl)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-11 px-3.5 py-2 text-xs font-semibold text-slate-100 bg-slate-900 border border-slate-700 hover:border-slate-500 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Live Preview</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectTemplate(tpl.name)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-11 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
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
                        <span>Use Template</span>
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

      {/* Interactive Live Preview Modal with Desktop/Mobile + Brand Color Customizer */}
      {previewTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="template-preview-title"
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setPreviewTemplate(null)}
        >
          <div
            className="animate-modal-rise w-full max-w-5xl bg-white text-slate-900 rounded-2xl border border-white/15 overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Interactive Controls Bar */}
            <div className="px-5 py-4 bg-[#050914] text-white flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
              <div>
                <p className="text-xs font-mono text-sky-400">
                  Interactive Live Preview · {previewTemplate.categoryLabel}
                </p>
                <h3 id="template-preview-title" className="font-display text-lg font-bold">
                  {previewTemplate.name}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Brand Color Swatch Tester */}
                <div className="flex items-center gap-1.5 pr-2 border-r border-slate-800">
                  <span className="text-[11px] text-slate-400 mr-1 hidden sm:inline">
                    Brand Color:
                  </span>
                  {PREVIEW_THEME_SWATCHES.map((swatch) => {
                    const isPicked = previewAccent === swatch.hex;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setPreviewAccent(swatch.hex)}
                        aria-label={`Preview with ${swatch.label}`}
                        title={swatch.label}
                        className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                          isPicked ? 'ring-2 ring-white scale-110' : 'opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    );
                  })}
                </div>

                {/* Desktop / Mobile Toggle */}
                <div className="inline-flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setPreviewViewport('desktop')}
                    aria-pressed={previewViewport === 'desktop'}
                    className={`inline-flex items-center gap-1.5 min-h-9 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      previewViewport === 'desktop'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewViewport('mobile')}
                    aria-pressed={previewViewport === 'mobile'}
                    className={`inline-flex items-center gap-1.5 min-h-9 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      previewViewport === 'mobile'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Mobile</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewTemplate(null)}
                  aria-label="Close template preview"
                  className="inline-flex items-center justify-center w-10 h-10 text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-md cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Simulated Live Site Frame */}
            <div className="bg-slate-100 p-4 sm:p-7 max-h-[66vh] overflow-y-auto flex justify-center">
              <div
                className={`bg-white border border-slate-200 rounded-xl overflow-hidden shadow-md transition-all duration-200 w-full ${
                  previewViewport === 'mobile' ? 'max-w-[375px]' : 'max-w-4xl'
                }`}
              >
                <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
                  <span className="font-display text-sm font-bold text-slate-950">
                    {previewTemplate.name.split(' ')[0]} Studio
                  </span>
                  {previewViewport === 'desktop' && (
                    <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
                      <span>Home</span>
                      <span>Services</span>
                      <span>Showcase</span>
                      <span>Contact</span>
                    </div>
                  )}
                  <span
                    className="px-3.5 py-1.5 text-[11px] font-semibold text-white rounded transition-colors"
                    style={{ backgroundColor: previewAccent }}
                  >
                    {previewTemplate.previewCta}
                  </span>
                </div>

                <div className="relative">
                  <div
                    className={
                      previewViewport === 'mobile' ? 'aspect-[4/3]' : 'aspect-[21/9]'
                    }
                  >
                    <ResilientImage
                      src={previewTemplate.image}
                      alt={previewTemplate.name}
                      fallbackTitle={previewTemplate.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent flex items-end p-5 sm:p-8">
                    <div className="max-w-lg">
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug text-balance">
                        {previewTemplate.previewHeroHeadline}
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm text-slate-200">
                        {previewTemplate.previewHeroSub}
                      </p>
                      <span
                        className="mt-4 inline-block px-4 py-2 text-xs font-semibold text-white rounded transition-colors"
                        style={{ backgroundColor: previewAccent }}
                      >
                        {previewTemplate.previewCta}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className={`p-6 grid gap-4 ${
                    previewViewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'
                  }`}
                >
                  {previewTemplate.previewSections.map((sec, idx) => (
                    <div
                      key={sec.label}
                      className="p-4 bg-slate-50 border border-slate-200 rounded-lg"
                    >
                      <p
                        className="font-mono text-xs font-semibold mb-1.5"
                        style={{ color: previewAccent }}
                      >
                        0{idx + 1}.
                      </p>
                      <p className="font-display text-sm font-bold text-slate-950">
                        {sec.label}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                        {sec.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Bottom Action Bar */}
            <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-600">
                <span className="font-semibold text-slate-950">
                  {previewTemplate.pagesIncluded}
                </span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span>{previewTemplate.scopeBadge}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span className="font-medium text-blue-700">Full QA Testing Included</span>
              </p>

              <button
                type="button"
                onClick={() => {
                  const chosen = previewTemplate.name;
                  setPreviewTemplate(null);
                  onSelectTemplate(chosen);
                }}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Build My Business Site With This Template</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
