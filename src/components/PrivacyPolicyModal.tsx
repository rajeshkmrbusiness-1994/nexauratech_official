import { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

interface PrivacyPolicyModalProps {
  open: boolean;
  onClose: () => void;
}

const POLICY_SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you submit an inquiry form on our website, we collect the details you voluntarily provide—such as your name, email address, optional phone or WhatsApp number, selected services or template preferences, and project notes.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'We use your details solely to understand your software testing, website development, or mobile app requirements, prepare a tailored proposal, communicate regarding your project, and provide GST-compliant invoicing when engaged.',
  },
  {
    title: '3. Data Sharing & Confidentiality',
    body: 'Nexaura Tech does not sell, rent, or trade your personal or business contact information to third parties. Project briefs, application credentials, staging environments, and test reports shared during engagements are treated as confidential.',
  },
  {
    title: '4. Data Security',
    body: 'We apply reasonable technical and organizational safeguards to protect information shared with us against unauthorized access, disclosure, or misuse.',
  },
  {
    title: '5. Cookies & External Links',
    body: 'Our website may link to external platforms such as our official Instagram page (@nexauratech.official). Those third-party services operate under their own privacy policies, and we encourage reviewing them separately.',
  },
  {
    title: '6. Your Rights & Contact',
    body: `You may request access to, correction of, or deletion of any personal details you have shared with us at any time by emailing ${COMPANY_INFO.primaryEmail} or ${COMPANY_INFO.email}.`,
  },
  {
    title: '7. Updates to This Policy',
    body: 'We may update this Privacy Policy periodically as our services evolve. Any revisions will be posted on this page with an updated effective date.',
  },
];

export function PrivacyPolicyModal({ open, onClose }: PrivacyPolicyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
      className="fixed inset-0 z-50 bg-black/82 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="animate-modal-rise w-full max-w-3xl bg-[#090F1E] text-slate-200 border border-white/[0.12] rounded-2xl overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#050914] border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" aria-hidden="true" />
            <div>
              <h2
                id="privacy-policy-title"
                className="font-display text-lg sm:text-xl font-bold text-white"
              >
                Privacy Policy
              </h2>
              <p className="text-xs font-mono text-slate-400 tabular-nums">
                {COMPANY_INFO.name} · GSTIN: {COMPANY_INFO.gstin}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-slate-900 border border-white/[0.1] text-slate-300 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="px-6 py-6 max-h-[68vh] overflow-y-auto space-y-6">
          <p className="text-sm text-slate-300 leading-relaxed">
            Effective Date: December 2026. {COMPANY_INFO.name} respects your privacy and is
            committed to protecting the personal and business details you share with us while
            exploring or using our software testing, website development, and mobile app
            development services.
          </p>

          <div className="space-y-5 divide-y divide-slate-800/80">
            {POLICY_SECTIONS.map((section) => (
              <div key={section.title} className="pt-5 first:pt-0">
                <h3 className="font-display text-base font-bold text-white">
                  {section.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bar */}
        <div className="px-6 py-4 bg-[#050914] border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm">
            <a
              href="/privacy-policy"
              className="font-medium text-sky-400 hover:text-sky-300 underline underline-offset-2 transition-colors"
            >
              Open Full Privacy Policy Page
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-slate-700">
              ·
            </span>
            <a
              href="mailto:nexauratech.team@gmail.com"
              className="text-slate-300 hover:text-white transition-colors"
            >
              nexauratech.team@gmail.com
            </a>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-h-10 px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
