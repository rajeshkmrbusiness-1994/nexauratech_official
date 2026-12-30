import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COMPANY_INFO, SOCIAL_LINKS } from '../data/siteData';
import { SocialIcon, SOCIAL_PLATFORM_STYLES } from './SocialIcons';
import { TrustSealsStrip } from './TrustSealsBadge';
import { handleSpotlightMove } from '../utils/spotlight';

interface ContactSectionProps {
  selectedServices: string[];
  onToggleService: (service: string) => void;
  selectedTemplate: string | null;
  onClearTemplate: () => void;
  onOpenPrivacy: () => void;
}

const SERVICE_OPTIONS = [
  'Manual Testing',
  'Automation Testing',
  'API Testing',
  'Load & Performance Testing',
  'Security & Mobile Device QA',
  'Website Development',
  'Mobile App Development',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d\s().-]{7,20}$/;

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection({
  selectedServices,
  onToggleService,
  selectedTemplate,
  onClearTemplate,
  onOpenPrivacy,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<
    'primaryEmail' | 'email' | 'phone' | 'gstin' | null
  >(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildMailtoHref = (reference?: string) => {
    const subjectParts = ['New Inquiry'];
    if (selectedTemplate) subjectParts.push(selectedTemplate);
    if (values.name.trim()) subjectParts.push(`from ${values.name.trim()}`);
    const subject = subjectParts.join(' — ');

    const bodyLines = [
      reference ? `Reference: ${reference}` : null,
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone / WhatsApp: ${values.phone.trim()}` : null,
      selectedTemplate ? `Chosen Template: ${selectedTemplate}` : null,
      selectedServices.length > 0 ? `Services: ${selectedServices.join(', ')}` : null,
      '',
      'Project Requirement:',
      values.message.trim(),
    ].filter((line): line is string => line !== null);

    return `mailto:${COMPANY_INFO.primaryEmail}?cc=${encodeURIComponent(
      COMPANY_INFO.email
    )}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number.';
    }
    if (!values.message.trim() || values.message.trim().length < 8) {
      nextErrors.message = 'Add a short note about what you need tested or built.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const refId = `NXT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${COMPANY_INFO.primaryEmail}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Inquiry (${refId}) — ${values.name.trim()}`,
            _cc: COMPANY_INFO.email,
            _replyto: values.email.trim(),
            _template: 'table',
            _captcha: 'false',
            Reference: refId,
            Name: values.name.trim(),
            Email: values.email.trim(),
            'Phone / WhatsApp': values.phone.trim() || 'Not provided',
            'Chosen Template': selectedTemplate || 'None',
            Services:
              selectedServices.length > 0
                ? selectedServices.join(', ')
                : 'General Inquiry',
            Message: values.message.trim(),
          }),
        }
      );

      const data = await response.json().catch(() => null);
      if (
        response.ok &&
        data &&
        (data.success === true || data.success === 'true')
      ) {
        setSubmittedRef(refId);
      } else {
        setSubmitError(
          'Could not send automatically right now. Please click below to send your inquiry directly via email.'
        );
      }
    } catch {
      setSubmitError(
        'Network issue while sending automatically. Please click below to send your inquiry directly via email.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async (
    field: 'primaryEmail' | 'email' | 'phone' | 'gstin',
    text: string
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setSubmitError(null);
    setValues({ name: '', email: '', phone: '', message: '' });
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="relative py-18 lg:py-24 bg-[#040710] bg-tech-grid text-slate-100 overflow-hidden"
    >
      {/* Vibrant brand cyan-violet-fuchsia ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 48% at 15% 22%, rgba(14, 165, 233, 0.16), transparent 65%), radial-gradient(ellipse 52% 50% at 85% 20%, rgba(168, 85, 247, 0.2), transparent 65%), radial-gradient(ellipse 44% 40% at 72% 92%, rgba(236, 72, 153, 0.14), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Dark theme contact details & official GSTIN */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-sky-400 mb-2">
                Connect With {COMPANY_INFO.name}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Ready to test your product or build your business website?
              </h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                Select the testing or development services you need and share a quick note.
                Our team will review your requirements and connect with you for a tailored
                proposal.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-800 space-y-5">
              <div>
                <p className="text-xs font-medium text-slate-400">Direct Email</p>
                <div className="mt-2 space-y-2.5">
                  <div className="flex items-center gap-3 flex-wrap">
                    <a
                      href={`mailto:${COMPANY_INFO.primaryEmail}?cc=${encodeURIComponent(COMPANY_INFO.email)}`}
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-white hover:text-sky-400 transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                      <span>{COMPANY_INFO.primaryEmail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy('primaryEmail', COMPANY_INFO.primaryEmail)
                      }
                      className="inline-flex items-center gap-1 min-h-9 px-2.5 py-1 text-xs font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded cursor-pointer transition-colors"
                    >
                      {copiedField === 'primaryEmail' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-slate-200 hover:text-sky-400 transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 text-violet-400 shrink-0" aria-hidden="true" />
                      <span>{COMPANY_INFO.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', COMPANY_INFO.email)}
                      className="inline-flex items-center gap-1 min-h-9 px-2.5 py-1 text-xs font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded cursor-pointer transition-colors"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Direct Phone Call */}
              <div className="pt-4 border-t border-slate-800/90">
                <p className="text-xs font-medium text-slate-400">Phone</p>
                <div className="mt-2 flex items-center gap-3 flex-wrap">
                  <a
                    href={COMPANY_INFO.phoneUrl}
                    aria-label={`Call Nexaura Tech at ${COMPANY_INFO.phoneDisplay}`}
                    className="inline-flex items-center gap-2 text-base font-semibold text-white hover:text-emerald-400 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', COMPANY_INFO.phoneDisplay)}
                    className="inline-flex items-center gap-1 min-h-9 px-2.5 py-1 text-xs font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded cursor-pointer transition-colors"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Official GST Registration Credential */}
              <div className="pt-4 border-t border-slate-800/90">
                <p className="text-xs font-medium text-slate-400">
                  Registered GST Number (GSTIN)
                </p>
                <div className="mt-2 flex items-center gap-3 flex-wrap">
                  <span className="inline-flex items-center gap-2 font-mono text-sm sm:text-base font-medium text-white tabular-nums">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.gstin}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('gstin', COMPANY_INFO.gstin)}
                    className="inline-flex items-center gap-1 min-h-9 px-2.5 py-1 text-xs font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded cursor-pointer transition-colors"
                  >
                    {copiedField === 'gstin' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-slate-400">
                  GST-compliant tax invoices provided for all software testing &amp; development
                  projects.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/90">
                <p className="text-xs font-medium text-slate-400">Follow Us</p>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SOCIAL_LINKS.map((social) => {
                    const style = SOCIAL_PLATFORM_STYLES[social.id];
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.ariaLabel}
                        className={`inline-flex items-center gap-2.5 min-h-11 px-3.5 py-2 rounded-lg bg-[#0B1120] border border-white/[0.1] text-slate-100 hover:text-white transition-all ${style.hover}`}
                      >
                        <SocialIcon
                          platform={social.id}
                          className={`w-4 h-4 shrink-0 ${style.icon}`}
                        />
                        <span className="min-w-0 flex flex-col leading-tight">
                          <span className="text-xs font-semibold text-white">
                            {social.name}
                          </span>
                          <span className="text-[11px] text-slate-400 truncate">
                            {social.handle}
                          </span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Validated Contact Form + Matched Trust Seals Strip */}
          <div className="lg:col-span-7 flex flex-col gap-5">
          <div
            onPointerMove={handleSpotlightMove}
            className="spotlight-card spotlight-border bg-[#090F1E]/95 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 sm:p-9 shadow-[0_32px_80px_-28px_rgba(37,99,235,0.38)]"
          >
            <div className="relative z-10">
            {submittedRef ? (
              <div role="status" aria-live="polite" className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-mono text-slate-400 tabular-nums">
                      Reference {submittedRef}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">
                      Thank you, {values.name}! Inquiry received.
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                      Our team at {COMPANY_INFO.name} has received your request at{' '}
                      <span className="font-medium text-white">
                        {COMPANY_INFO.primaryEmail}
                      </span>{' '}
                      (with a copy to{' '}
                      <span className="font-medium text-slate-200">
                        {COMPANY_INFO.email}
                      </span>
                      ) and will reach out to{' '}
                      <span className="font-medium text-white">{values.email}</span> to
                      discuss the next steps.
                    </p>
                  </div>
                </div>

                {(selectedServices.length > 0 || selectedTemplate) && (
                  <div className="pt-4 border-t border-slate-800 text-sm space-y-2">
                    {selectedTemplate && (
                      <p>
                        <span className="text-slate-400">Template: </span>
                        <span className="font-semibold text-sky-400">{selectedTemplate}</span>
                      </p>
                    )}
                    {selectedServices.length > 0 && (
                      <p>
                        <span className="text-slate-400">Services: </span>
                        <span className="font-medium text-slate-100">
                          {selectedServices.join(' · ')}
                        </span>
                      </p>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-md transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                  <a
                    href={buildMailtoHref(submittedRef)}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 text-sm font-medium text-slate-200 bg-[#060B16] border border-slate-700 hover:border-sky-400/60 hover:text-white rounded-md transition-colors"
                  >
                    <Mail className="w-4 h-4 text-sky-400" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {selectedTemplate && (
                  <div className="px-4 py-3 bg-blue-950/50 border border-blue-500/40 rounded-lg flex items-center justify-between gap-3 text-sm">
                    <span>
                      <span className="text-slate-300">Chosen Template: </span>
                      <span className="font-semibold text-sky-300">{selectedTemplate}</span>
                    </span>
                    <button
                      type="button"
                      onClick={onClearTemplate}
                      aria-label="Clear selected template"
                      className="inline-flex items-center justify-center w-7 h-7 text-slate-300 hover:text-white rounded hover:bg-blue-900/60 cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <div>
                  <span className="block text-sm font-semibold text-white mb-2.5">
                    What do you need?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <label
                          key={service}
                          className={`flex items-center gap-2.5 min-h-10 px-3.5 py-2 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors ${
                            active
                              ? 'bg-blue-600/20 border-blue-500 text-white font-medium'
                              : 'bg-[#060B16] border-slate-800 text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => onToggleService(service)}
                            className="w-4 h-4 rounded border-slate-600 bg-slate-900 text-blue-500 focus:ring-blue-500 shrink-0"
                          />
                          <span className="truncate">{service}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full min-h-11 px-3.5 py-2.5 text-sm bg-[#060B16] rounded-lg border text-white placeholder:text-slate-500 focus:outline-2 focus:outline-blue-500 ${
                        errors.name ? 'border-rose-500' : 'border-slate-700'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Email <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="Email"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full min-h-11 px-3.5 py-2.5 text-sm bg-[#060B16] rounded-lg border text-white placeholder:text-slate-500 focus:outline-2 focus:outline-blue-500 ${
                        errors.email ? 'border-rose-500' : 'border-slate-700'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-phone"
                    className="block text-sm font-medium text-slate-200 mb-1.5"
                  >
                    Phone / WhatsApp{' '}
                    <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="Phone / WhatsApp"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full min-h-11 px-3.5 py-2.5 text-sm bg-[#060B16] rounded-lg border text-white placeholder:text-slate-500 focus:outline-2 focus:outline-blue-500 ${
                      errors.phone ? 'border-rose-500' : 'border-slate-700'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-message"
                    className="block text-sm font-medium text-slate-200 mb-1.5"
                  >
                    Project Requirement <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="lead-message"
                    rows={3}
                    required
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your testing requirements or the website / mobile app you want to build..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#060B16] rounded-lg border text-white placeholder:text-slate-500 focus:outline-2 focus:outline-blue-500 ${
                      errors.message ? 'border-rose-500' : 'border-slate-700'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-rose-950/40 border border-rose-500/40 text-xs sm:text-sm text-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <span className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </span>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center justify-center gap-1.5 min-h-9 px-3.5 py-1.5 rounded-md bg-rose-500/20 border border-rose-400/50 text-xs font-semibold text-white hover:bg-rose-500/35 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </a>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-7 py-3 text-sm font-semibold text-white bg-gradient-to-r from-sky-500 via-blue-600 to-fuchsia-600 hover:from-sky-400 hover:via-blue-500 hover:to-pink-500 disabled:opacity-70 disabled:cursor-not-allowed rounded-md shadow-[0_0_32px_-6px_rgba(168,85,247,0.68)] transition-all cursor-pointer whitespace-nowrap"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Send Inquiry</span>
                      </>
                    )}
                  </button>
                  <p className="text-xs text-slate-400">
                    By submitting, you agree to our{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="text-sky-400 hover:text-sky-300 underline underline-offset-2 cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                    .
                  </p>
                </div>
              </form>
            )}
            </div>
          </div>

          <TrustSealsStrip />
          </div>
        </div>
      </div>
    </section>
  );
}
