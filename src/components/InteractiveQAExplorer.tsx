import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Circle,
  Code2,
  Layers,
  Loader2,
  Play,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Globe,
} from 'lucide-react';
import { handleSpotlightMove } from '../utils/spotlight';

interface InteractiveQAExplorerProps {
  onRequestService: (serviceTitle: string) => void;
}

type ExplorerTab = 'automation' | 'api' | 'load' | 'release';

const TABS: { id: ExplorerTab; label: string; icon: typeof Play; service: string }[] = [
  { id: 'automation', label: 'Automation Flow', icon: Play, service: 'Automation Testing' },
  { id: 'api', label: 'API Inspector', icon: Code2, service: 'API Testing' },
  { id: 'load', label: 'Load Simulator', icon: Activity, service: 'Load & Performance Testing' },
  { id: 'release', label: 'Release Checklist', icon: Layers, service: 'Website Development' },
];

const SUITE_SPECS = [
  { id: 'login', name: 'Authentication & Session Flow', area: 'Playwright · Desktop & Mobile' },
  { id: 'search', name: 'Catalog Search, Filter & Pagination', area: 'Cross-Browser · Chrome / Safari / Firefox' },
  { id: 'api', name: 'Backend Schema & Error Guardrails', area: 'REST Contract · Auth Validation' },
  { id: 'checkout', name: 'Cart, UPI & Card Checkout Path', area: 'End-to-End · Regression Guard' },
  { id: 'responsive', name: 'Responsive Viewport & Accessibility Check', area: 'iOS · Android · Tablet Layouts' },
];

const API_SAMPLES = [
  {
    id: 'orders',
    method: 'POST',
    endpoint: '/v1/orders',
    summary: 'Validates payload schema, pricing rules, and order creation status.',
    request: `{
  "customerId": "cust_4092",
  "items": [{ "sku": "PRO-WEB-01", "qty": 1 }],
  "paymentMethod": "UPI"
}`,
    response: `{
  "orderId": "ord_88124",
  "status": "CONFIRMED",
  "currency": "INR",
  "receiptReady": true
}`,
    checks: [
      'HTTP status matches 201 Created contract',
      'Order ID and currency fields match JSON schema',
      'Unauthorized token returns 401 cleanly',
    ],
  },
  {
    id: 'profile',
    method: 'GET',
    endpoint: '/v1/profile/me',
    summary: 'Ensures sensitive fields are masked and role permissions are enforced.',
    request: `GET /v1/profile/me
Authorization: Bearer <scoped_token>
Accept: application/json`,
    response: `{
  "id": "usr_7120",
  "role": "business_admin",
  "verified": true,
  "gstInvoiceEnabled": true
}`,
    checks: [
      'Password hash & secrets omitted from payload',
      'Expired bearer token rejected with 401',
      'Cross-account access blocked with 403',
    ],
  },
  {
    id: 'otp',
    method: 'POST',
    endpoint: '/v1/auth/otp/verify',
    summary: 'Tests rate limiting, invalid OTP rejection, and session issuance.',
    request: `{
  "channel": "mobile",
  "otpCode": "492817",
  "device": "android_app"
}`,
    response: `{
  "authenticated": true,
  "sessionIssued": true,
  "rateLimitRemaining": 4
}`,
    checks: [
      'Invalid OTP returns structured error message',
      'Brute-force bursts trigger rate-limit policy',
      'Single-use code cannot be replayed',
    ],
  },
];

const RELEASE_CHECKLISTS = {
  web: {
    label: 'Business Website',
    service: 'Website Development',
    points: [
      { title: 'Responsive Grid Audit', detail: 'Verified across phone, tablet, laptop, and widescreen displays' },
      { title: 'SEO & Metadata Setup', detail: 'Clean titles, Open Graph previews, semantic headings & sitemaps' },
      { title: 'Forms & Lead Validation', detail: 'Email, phone, and spam protection tested end-to-end' },
      { title: 'Cross-Browser QA Pass', detail: 'Consistent layout and controls in Chrome, Safari, Edge, and Firefox' },
    ],
  },
  mobile: {
    label: 'Mobile App (iOS & Android)',
    service: 'Mobile App Development',
    points: [
      { title: 'Real-Device Gesture Testing', detail: 'Touch targets, keyboards, and back navigation across screen sizes' },
      { title: 'Network & Offline Handling', detail: 'Graceful loading, retry, and recovery on slow cellular connections' },
      { title: 'Auth & Payment Flows', detail: 'OTP login, UPI/card callbacks, and biometric unlock verified' },
      { title: 'Store Submission Readiness', detail: 'Icons, splash screens, permissions, and crash-free smoke suite' },
    ],
  },
};

export function InteractiveQAExplorer({ onRequestService }: InteractiveQAExplorerProps) {
  const [activeTab, setActiveTab] = useState<ExplorerTab>('automation');

  // Automation Suite interactive state
  const [runState, setRunState] = useState<'idle' | 'running' | 'done'>('done');
  const [passedCount, setPassedCount] = useState<number>(SUITE_SPECS.length);
  const timerRef = useRef<number | null>(null);

  // API Inspector state
  const [apiId, setApiId] = useState<string>('orders');
  const activeApi = API_SAMPLES.find((a) => a.id === apiId) ?? API_SAMPLES[0];

  // Load Curve Simulator state
  const [users, setUsers] = useState<number>(4500);

  // Release Checklist state
  const [releasePlatform, setReleasePlatform] = useState<'web' | 'mobile'>('web');

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const startSuiteRun = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setRunState('running');
    setPassedCount(0);

    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 1;
      setPassedCount(step);
      if (step >= SUITE_SPECS.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setRunState('done');
      }
    }, 520);
  };

  // Illustrative load modeling curve (smoothly updates SVG path & metrics)
  const loadModel = useMemo(() => {
    const ratio = (users - 500) / (10000 - 500); // 0..1
    const estRps = Math.round(280 + ratio * 4620);
    const estP95 = Math.round(92 + Math.pow(ratio, 1.65) * 195);
    const tier =
      users <= 3000 ? 'Comfortably Scaled' : users <= 7500 ? 'High-Traffic Ready' : 'Peak Stress Zone';

    // Build 11 sample SVG points along width 520, height 160
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i <= 10; i++) {
      const f = i / 10;
      const x = 18 + f * 484;
      const curve = Math.pow(f, 1.35) * (0.28 + ratio * 0.62);
      const wave = Math.sin(f * Math.PI * 3 + ratio * 2) * (0.045 + ratio * 0.03);
      const normY = Math.min(0.92, Math.max(0.08, curve + wave + 0.08));
      const y = 148 - normY * 124;
      pts.push({ x, y });
    }

    const linePath = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const areaPath = `${linePath} L 502 148 L 18 148 Z`;

    return { estRps, estP95, tier, linePath, areaPath, peakPoint: pts[pts.length - 1] };
  }, [users]);

  const currentTabMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];
  const ctaService =
    activeTab === 'release' ? RELEASE_CHECKLISTS[releasePlatform].service : currentTabMeta.service;

  return (
    <section
      id="workflow"
      className="relative py-18 lg:py-24 bg-[#03060E] text-slate-100 border-b border-slate-800/90 bg-tech-grid overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 48% 45% at 15% 15%, rgba(56, 189, 248, 0.16), transparent 68%), radial-gradient(ellipse 48% 45% at 88% 18%, rgba(168, 85, 247, 0.18), transparent 68%), radial-gradient(ellipse 42% 38% at 50% 95%, rgba(236, 72, 153, 0.12), transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-400 mb-2">
              Interactive Engineering Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Explore how Nexaura Tech tests and ships reliable software.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Click through interactive walkthroughs of our automated test suites, API contract
              checks, load planning curves, and release readiness checklists.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Interactive QA and development walkthroughs"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#0A1020] border border-white/[0.08] rounded-xl"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 min-h-10 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 text-white shadow-[0_0_24px_-4px_rgba(168,85,247,0.65)]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage */}
        <div
          onPointerMove={handleSpotlightMove}
          className="spotlight-card spotlight-border mt-10 rounded-2xl bg-[#070C18]/92 backdrop-blur-xl border border-white/[0.08] p-5 sm:p-8 shadow-[0_32px_80px_-32px_rgba(37,99,235,0.35)]"
        >
          <div className="relative z-10">
            {activeTab === 'automation' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <p className="text-xs font-medium text-sky-400">
                      Sample Test Flow Walkthrough
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                      Automated Regression Suite
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      Every critical flow runs automatically across browsers and viewports so
                      regressions are caught before customers ever see them.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>Suite Progress</span>
                      <span className="font-mono tabular-nums text-white">
                        {passedCount} / {SUITE_SPECS.length} checks complete
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden border border-white/[0.06]">
                      <div
                        className="h-full origin-left bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 transition-transform duration-300 ease-settle"
                        style={{ transform: `scaleX(${passedCount / SUITE_SPECS.length})` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={startSuiteRun}
                      disabled={runState === 'running'}
                      className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                    >
                      {runState === 'running' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Running Suite...</span>
                        </>
                      ) : (
                        <>
                          <RotateCcw className="w-4 h-4" aria-hidden="true" />
                          <span>Run Sample Suite</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 divide-y divide-slate-800/80 border border-slate-800/90 rounded-xl bg-[#040710] overflow-hidden">
                  {SUITE_SPECS.map((spec, idx) => {
                    const isPassed = idx < passedCount;
                    const isRunning = runState === 'running' && idx === passedCount;
                    return (
                      <div
                        key={spec.id}
                        className="px-4 sm:px-5 py-4 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          {isPassed ? (
                            <CheckCircle2
                              className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : isRunning ? (
                            <Loader2
                              className="w-5 h-5 text-sky-400 animate-spin shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="w-5 h-5 text-slate-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white truncate">
                              {spec.name}
                            </p>
                            <p className="text-xs text-slate-400 mt-0.5 truncate">
                              {spec.area}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`text-xs font-mono shrink-0 ${
                            isPassed
                              ? 'text-emerald-400'
                              : isRunning
                              ? 'text-sky-400'
                              : 'text-slate-500'
                          }`}
                        >
                          {isPassed ? 'Pass' : isRunning ? 'Checking' : 'Queued'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-sky-400">
                      REST &amp; GraphQL Contract Lab
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">
                      Inspect Request, Response &amp; Schema Assertions
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {API_SAMPLES.map((sample) => {
                      const active = sample.id === apiId;
                      return (
                        <button
                          key={sample.id}
                          type="button"
                          onClick={() => setApiId(sample.id)}
                          className={`min-h-10 px-3.5 py-2 text-xs font-mono rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-blue-600/20 border-sky-400/70 text-white'
                              : 'bg-[#040710] border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
                          }`}
                        >
                          <span className="text-sky-400 mr-1.5">{sample.method}</span>
                          <span>{sample.endpoint}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="text-sm text-slate-300">{activeApi.summary}</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="rounded-xl border border-slate-800 bg-[#040710] overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-slate-800 text-xs font-mono text-slate-400">
                      Sample Request Payload
                    </div>
                    <pre className="p-4 text-xs sm:text-sm font-mono text-sky-300 overflow-x-auto leading-relaxed">
                      {activeApi.request}
                    </pre>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-[#040710] overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-slate-800 text-xs font-mono text-slate-400">
                      Expected Contract Response
                    </div>
                    <pre className="p-4 text-xs sm:text-sm font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                      {activeApi.response}
                    </pre>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {activeApi.checks.map((check) => (
                    <div
                      key={check}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                    >
                      <ShieldCheck
                        className="w-4 h-4 text-sky-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{check}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'load' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <p className="text-xs font-medium text-sky-400">
                      Illustrative Capacity Planning Curve
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                      Stress-Test Concurrency Before Launch
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      Adjust simulated concurrent users to preview how throughput and latency
                      targets are profiled during k6 and JMeter load engagements.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="concurrency-slider"
                        className="text-xs font-medium text-slate-300"
                      >
                        Simulated Concurrent Users
                      </label>
                      <span className="font-mono text-lg font-bold text-white tabular-nums">
                        {users.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <input
                      id="concurrency-slider"
                      type="range"
                      min={500}
                      max={10000}
                      step={500}
                      value={users}
                      onChange={(e) => setUsers(Number(e.target.value))}
                      className="nexaura-slider w-full cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                      <span>500</span>
                      <span>5,000</span>
                      <span>10,000</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800/90">
                    <div>
                      <p className="text-xs text-slate-400">Target RPS</p>
                      <p className="mt-1 font-mono text-lg font-bold text-sky-300 tabular-nums">
                        {loadModel.estRps.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Model P95</p>
                      <p className="mt-1 font-mono text-lg font-bold text-violet-300 tabular-nums">
                        {loadModel.estP95} ms
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Profile</p>
                      <p className="mt-1 text-xs sm:text-sm font-semibold text-white">
                        {loadModel.tier}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#040710] p-4 sm:p-6">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                    <span>Illustrative Throughput Curve</span>
                    <span className="font-mono tabular-nums">
                      {users.toLocaleString('en-IN')} virtual users
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 520 170"
                    className="w-full h-auto"
                    role="img"
                    aria-label={`Illustrative load curve at ${users} concurrent users`}
                  >
                    <defs>
                      <linearGradient id="nexauraAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.42" />
                        <stop offset="55%" stopColor="#6366f1" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#a855f7" stopOpacity="0.02" />
                      </linearGradient>
                      <linearGradient id="nexauraLineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="55%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>

                    {[36, 74, 112, 148].map((y) => (
                      <line
                        key={y}
                        x1="18"
                        y1={y}
                        x2="502"
                        y2={y}
                        stroke="rgba(148,163,184,0.12)"
                        strokeDasharray="4 4"
                      />
                    ))}

                    <path d={loadModel.areaPath} fill="url(#nexauraAreaGrad)" />
                    <path
                      d={loadModel.linePath}
                      fill="none"
                      stroke="url(#nexauraLineGrad)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx={loadModel.peakPoint.x}
                      cy={loadModel.peakPoint.y}
                      r="6"
                      fill="#040710"
                      stroke="#a855f7"
                      strokeWidth="3"
                    />
                  </svg>
                  <p className="mt-2 text-[11px] text-slate-500">
                    Illustrative curve for planning discussion; real benchmarks are measured against
                    your staging environment.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'release' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-sky-400">
                      Built &amp; QA-Verified Together
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">
                      Pre-Launch Engineering Standards
                    </h3>
                  </div>

                  <div className="inline-flex items-center gap-1 p-1 bg-[#040710] border border-slate-800 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setReleasePlatform('web')}
                      aria-pressed={releasePlatform === 'web'}
                      className={`inline-flex items-center gap-2 min-h-9 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        releasePlatform === 'web'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Business Website</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setReleasePlatform('mobile')}
                      aria-pressed={releasePlatform === 'mobile'}
                      className={`inline-flex items-center gap-2 min-h-9 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        releasePlatform === 'mobile'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Mobile App</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {RELEASE_CHECKLISTS[releasePlatform].points.map((point, idx) => (
                    <div
                      key={point.title}
                      className="p-5 rounded-xl border border-slate-800 bg-[#040710] flex items-start gap-4"
                    >
                      <span className="font-mono text-sm font-semibold text-sky-400 tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <div>
                        <p className="font-display text-base font-bold text-white">
                          {point.title}
                        </p>
                        <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                          {point.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Shared bottom CTA bar linking explorer directly to Contact */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-300">
                Need <span className="font-semibold text-white">{ctaService}</span> for your
                product or business?
              </p>
              <button
                type="button"
                onClick={() => onRequestService(ctaService)}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 hover:from-sky-400 hover:via-blue-500 hover:to-fuchsia-500 rounded-md shadow-[0_0_26px_-6px_rgba(168,85,247,0.6)] transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Add {ctaService} to Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
