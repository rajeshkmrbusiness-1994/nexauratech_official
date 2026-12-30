import { Mail, Phone } from 'lucide-react';
import { COMPANY_INFO, SOCIAL_LINKS } from '../data/siteData';
import { SocialIcon, SOCIAL_PLATFORM_STYLES } from './SocialIcons';
import { DunsSealEmblem } from './TrustSealsBadge';

interface FooterProps {
  onOpenPrivacy?: () => void;
}

export function Footer(_props: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#02050B] text-slate-400">
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-sky-500 via-indigo-500 via-violet-500 to-fuchsia-500 opacity-75"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Clean, balanced top row — intentionally NO logo image at the bottom */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-800/80">
          <div className="space-y-1.5 text-center md:text-left">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-nexaura-gradient hover:opacity-90 transition-opacity"
            >
              {COMPANY_INFO.name}
            </a>
            <p className="text-xs sm:text-sm text-slate-400">
              Software Testing · Website Development · Mobile App Development
            </p>
            <p className="font-mono text-xs text-slate-500 tabular-nums">
              GSTIN: {COMPANY_INFO.gstin}
            </p>
            <div className="pt-1 flex justify-center md:justify-start">
              <div
                aria-label={`D-U-N-S Registered Number ${COMPANY_INFO.duns}`}
                className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#071226] border border-sky-400/25 shadow-[0_0_20px_-8px_rgba(56,189,248,0.45)]"
              >
                <DunsSealEmblem className="w-11 h-10 shrink-0" />
                <div className="flex flex-col leading-tight text-left">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                    D-U-N-S<sup className="text-[7px] ml-0.5">&reg;</sup> Registered
                  </span>
                  <span className="font-mono text-xs font-semibold text-white tabular-nums tracking-wide">
                    {COMPANY_INFO.duns}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-slate-300"
          >
            <a href="#top" className="hover:text-white transition-colors">
              Home
            </a>
            <a
              href="/nexaura-one"
              className="text-sky-300 hover:text-white font-medium transition-colors"
            >
              Nexaura One
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              Mission
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Testing &amp; Dev
            </a>
            <a href="#workflow" className="hover:text-white transition-colors">
              Interactive QA
            </a>
            <a href="#templates" className="hover:text-white transition-colors">
              Templates
            </a>
            <a href="/contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          {/* Direct Contact & Official Social Media Links */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5">
            <a
              href={`mailto:${COMPANY_INFO.primaryEmail}?cc=${encodeURIComponent(COMPANY_INFO.email)}`}
              aria-label={`Email ${COMPANY_INFO.primaryEmail}`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#090F1E] border border-white/[0.08] text-slate-300 hover:text-sky-400 hover:border-sky-400/50 transition-colors"
              title={`${COMPANY_INFO.primaryEmail} · ${COMPANY_INFO.email}`}
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={COMPANY_INFO.phoneUrl}
              aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#090F1E] border border-white/[0.08] text-emerald-400 hover:text-white hover:border-emerald-400/60 hover:bg-emerald-500/20 transition-all"
              title={`Call · ${COMPANY_INFO.phoneDisplay}`}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>
            {SOCIAL_LINKS.map((social) => {
              const style = SOCIAL_PLATFORM_STYLES[social.id];
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  title={`${social.name} · ${social.handle}`}
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#090F1E] border border-white/[0.08] text-slate-200 hover:text-white transition-all ${style.hover}`}
                >
                  <SocialIcon
                    platform={social.id}
                    className={`w-4 h-4 ${style.icon}`}
                  />
                </a>
              );
            })}
          </div>
        </div>

        {/* Clean Centered Copyright & Legal Links Bar */}
        <div className="pt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2 sm:gap-3.5 text-xs text-slate-500">
          <p>
            &copy; {currentYear} Nexaura Tech. All Rights Reserved.
          </p>
          <span aria-hidden="true" className="hidden sm:inline text-slate-700">
            ·
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5">
            <a
              href="/nexaura-one"
              className="text-sky-300 hover:text-sky-200 underline underline-offset-4 decoration-sky-500/50 hover:decoration-sky-300 transition-colors"
            >
              Nexaura One
            </a>
            <span aria-hidden="true" className="text-slate-700">
              ·
            </span>
            <a
              href="/privacy-policy"
              className="text-slate-400 hover:text-sky-400 underline underline-offset-4 decoration-slate-700 hover:decoration-sky-400/60 transition-colors"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true" className="text-slate-700">
              ·
            </span>
            <a
              href="/terms"
              className="text-slate-400 hover:text-sky-400 underline underline-offset-4 decoration-slate-700 hover:decoration-sky-400/60 transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <span aria-hidden="true" className="text-slate-700">
              ·
            </span>
            <a
              href="/refund-policy"
              className="text-slate-400 hover:text-sky-400 underline underline-offset-4 decoration-slate-700 hover:decoration-sky-400/60 transition-colors"
            >
              Refund &amp; Cancellation Policy
            </a>
            <span aria-hidden="true" className="text-slate-700">
              ·
            </span>
            <a
              href="/contact"
              className="text-slate-400 hover:text-sky-400 underline underline-offset-4 decoration-slate-700 hover:decoration-sky-400/60 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
