import { COMPANY_INFO } from '../data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#02050B] text-slate-400 border-t border-slate-800/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <a
            href="#top"
            aria-label="Nexaura Tech Home"
            className="inline-flex items-center gap-3 shrink-0 whitespace-nowrap"
          >
            <span className="w-10 h-10 rounded-lg overflow-hidden bg-black flex items-center justify-center shrink-0">
              <img
                src={COMPANY_INFO.logo}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-12 h-12 object-cover object-top scale-125 mix-blend-screen"
              />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              {COMPANY_INFO.name}
            </span>
          </a>
          <div className="text-xs text-slate-400 space-y-1 sm:pl-4 sm:border-l sm:border-slate-800">
            <p className="text-slate-300 font-medium">
              Manual, Automation, API &amp; Load Testing · Web &amp; Mobile App Development
            </p>
            <p className="font-mono text-slate-400 tabular-nums">
              GSTIN: {COMPANY_INFO.gstin}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-6 text-xs">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-slate-300">
            <a href="#services" className="hover:text-white transition-colors">
              Testing &amp; Dev
            </a>
            <a href="#templates" className="hover:text-white transition-colors">
              Templates
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              {COMPANY_INFO.email}
            </a>
          </nav>

          <p className="text-slate-500">
            &copy; {currentYear} {COMPANY_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
