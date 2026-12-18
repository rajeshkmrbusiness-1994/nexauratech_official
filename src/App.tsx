/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { ServicesCarouselSection } from './components/ServicesCarouselSection';
import { TemplatesCarouselSection } from './components/TemplatesCarouselSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { HeroSlide } from './data/siteData';

export default function App() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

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

        <ServicesCarouselSection
          selectedServices={selectedServices}
          onSelectService={handleSelectService}
        />

        <TemplatesCarouselSection
          selectedTemplateName={selectedTemplate}
          onSelectTemplate={handleSelectTemplate}
        />

        <ContactSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          selectedTemplate={selectedTemplate}
          onClearTemplate={() => setSelectedTemplate(null)}
        />
      </main>

      <Footer />
    </div>
  );
}
