/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { ExpertMissionSection } from './components/ExpertMissionSection';
import { ServicesCarouselSection } from './components/ServicesCarouselSection';
import { InteractiveQAExplorer } from './components/InteractiveQAExplorer';
import { TemplatesCarouselSection } from './components/TemplatesCarouselSection';
import { ContactSection } from './components/ContactSection';
import { ArrowRight, Layers, Phone } from 'lucide-react';
import { Footer } from './components/Footer';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { COMPANY_INFO, type HeroSlide } from './data/siteData';

export default function App() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle) ? prev : [...prev, serviceTitle]
    );
    scrollToSection('contact');
  };

  const handleSelectTemplate = (templateName: string) => {
    setSelectedTemplate(templateName);
    setSelectedServices((prev) =>
      prev.includes('Website Development') ? prev : [...prev, 'Website Development']
    );
    scrollToSection('contact');
  };

  const handleHeroCta = (slide: HeroSlide) => {
    if (slide.presetService) {
      setSelectedServices((prev) =>
        prev.includes(slide.presetService!) ? prev : [...prev, slide.presetService!]
      );
    }
    scrollToSection(slide.ctaTarget);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#02050B] text-slate-100">
      <Navbar onContactClick={() => scrollToSection('contact')} />

      <main className="flex-1">
        <HeroCarousel onSlideCta={handleHeroCta} />

        {/* Flagship SaaS Product Spotlight: Nexaura One */}
        <section
          aria-label="Nexaura One flagship product"
          className="relative bg-[#040814] border-b border-white/[0.08] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 120% at 10% 50%, rgba(14, 165, 233, 0.16), transparent 68%), radial-gradient(ellipse 46% 120% at 90% 50%, rgba(168, 85, 247, 0.18), transparent 68%)',
            }}
          />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Our Products</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                <span className="text-nexaura-gradient">Nexaura One</span> — GST Billing, Inventory &amp; Payroll Suite
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                All-in-one billing, POS printing, all types of GST reports &amp; filings (GSTR-1,
                2A/2B, 3B, 4, 9, E-Way Bill &amp; E-Invoicing), stock control, payroll, and cloud
                sync for Indian businesses. 14-day Free Trial · Plans from{' '}
                <strong className="text-white">₹149/month</strong> via Razorpay.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/nexaura-one"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-sky-500 via-blue-600 to-fuchsia-600 hover:from-sky-400 hover:via-blue-500 hover:to-pink-500 rounded-md shadow-[0_0_28px_-6px_rgba(168,85,247,0.65)] transition-all whitespace-nowrap"
              >
                <span>Explore Nexaura One &amp; Pricing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <ExpertMissionSection onGetQuoteClick={() => scrollToSection('contact')} />

        <ServicesCarouselSection
          selectedServices={selectedServices}
          onSelectService={handleSelectService}
        />

        <InteractiveQAExplorer onRequestService={handleSelectService} />

        <TemplatesCarouselSection
          selectedTemplateName={selectedTemplate}
          onSelectTemplate={handleSelectTemplate}
        />

        <ContactSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          selectedTemplate={selectedTemplate}
          onClearTemplate={() => setSelectedTemplate(null)}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <PrivacyPolicyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      <a
        href={COMPANY_INFO.phoneUrl}
        aria-label={`Call ${COMPANY_INFO.name} (${COMPANY_INFO.phoneDisplay})`}
        title={`Call · ${COMPANY_INFO.phoneDisplay}`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-13 h-13 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-[0_10px_30px_-4px_rgba(16,185,129,0.65)] ring-1 ring-white/25 hover:scale-105 hover:from-emerald-300 hover:to-green-500 active:scale-95 transition-all"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
      </a>
    </div>
  );
}
