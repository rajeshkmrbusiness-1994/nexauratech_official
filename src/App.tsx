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
import { Footer } from './components/Footer';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { WhatsAppIcon } from './components/SocialIcons';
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
        href={COMPANY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${COMPANY_INFO.name} on WhatsApp (${COMPANY_INFO.whatsappDisplay})`}
        title={`WhatsApp · ${COMPANY_INFO.whatsappDisplay}`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-13 h-13 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-[0_10px_30px_-4px_rgba(16,185,129,0.65)] ring-1 ring-white/25 hover:scale-105 hover:from-emerald-300 hover:to-green-500 active:scale-95 transition-all"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>
    </div>
  );
}
