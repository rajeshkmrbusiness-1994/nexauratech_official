import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Layers, Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

const PRODUCT_ITEMS = [
  {
    href: '/nexaura-one',
    name: 'Nexaura One',
    tagline: 'All types of GST / Non-GST Billing, Inventory, Payroll & Accounting Suite',
  },
];

const NAV_ITEMS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'Mission' },
  { href: '#services', label: 'Testing & Dev' },
  { href: '#workflow', label: 'Interactive QA' },
  { href: '#templates', label: 'Templates' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!productsOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProductsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [productsOpen]);

  const handleMobileAction = () => {
    setMobileOpen(false);
    onContactClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#03060F]/82 backdrop-blur-xl border-b border-white/[0.08]'
          : 'bg-black/90 backdrop-blur-md border-b border-slate-900/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left balance spacer on large desktop — intentionally no small corner logo/name */}
        <div className="hidden lg:block w-36 shrink-0" aria-hidden="true" />

        {/* Centered clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium text-slate-300"
        >
          <a
            href="#top"
            className="group relative py-1 text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Home</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 transition-transform duration-200 ease-settle group-hover:scale-x-100"
            />
          </a>

          {/* Products Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              aria-expanded={productsOpen}
              aria-haspopup="menu"
              className="group relative py-1 inline-flex items-center gap-1 font-semibold text-sky-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  productsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[2px] origin-left bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 transition-transform duration-200 ease-settle ${
                  productsOpen ? 'scale-x-100 opacity-100' : 'scale-x-100 opacity-70 group-hover:opacity-100'
                }`}
              />
            </button>

            {productsOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2.5 w-80 z-50"
              >
                <div className="rounded-xl bg-[#070D1D]/98 backdrop-blur-xl border border-white/[0.12] p-2 shadow-[0_24px_60px_-16px_rgba(56,189,248,0.35)]">
                  {PRODUCT_ITEMS.map((product) => (
                    <a
                      key={product.href}
                      href={product.href}
                      role="menuitem"
                      onClick={() => setProductsOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-gradient-to-r hover:from-sky-500/12 hover:to-violet-500/12 border border-transparent hover:border-sky-400/30 transition-all group/item"
                    >
                      <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-sky-500/20 to-violet-500/25 border border-sky-400/30 text-sky-300 shrink-0">
                        <Layers className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-white group-hover/item:text-sky-300 transition-colors">
                            {product.name}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-sky-300 shrink-0" aria-hidden="true" />
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-400 leading-snug">
                          {product.tagline}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_ITEMS.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 transition-transform duration-200 ease-settle group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Mobile menu trigger on left for small screens */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-slate-200 hover:text-white rounded-md border border-slate-800 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Single Primary Action */}
        <div className="flex items-center justify-end md:w-40 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 hover:from-sky-400 hover:via-blue-500 hover:to-fuchsia-500 rounded-md shadow-[0_0_26px_-6px_rgba(168,85,247,0.65)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Get Free Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Ultra-thin scroll reading progress line */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-sky-400 via-indigo-500 via-violet-500 to-fuchsia-500 transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-slate-800/80 bg-[#03060F]/95 backdrop-blur-xl px-4 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            <a
              href="#top"
              onClick={() => setMobileOpen(false)}
              className="min-h-11 px-2 flex items-center text-base font-medium text-slate-200 hover:text-sky-400 transition-colors"
            >
              Home
            </a>

            <div>
              <button
                type="button"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                aria-expanded={mobileProductsOpen}
                className="w-full min-h-11 px-2 flex items-center justify-between text-base font-semibold text-sky-300 hover:text-white transition-colors cursor-pointer"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileProductsOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileProductsOpen && (
                <div className="pl-3 pr-1 pb-1 space-y-1">
                  {PRODUCT_ITEMS.map((product) => (
                    <a
                      key={product.href}
                      href={product.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900/70 border border-white/[0.08] text-slate-100 hover:border-sky-400/40"
                    >
                      <Layers className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="flex flex-col">
                        <span className="text-sm font-semibold">{product.name}</span>
                        <span className="text-xs text-slate-400 leading-snug">
                          {product.tagline}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {NAV_ITEMS.slice(1).map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-11 px-2 flex items-center text-base font-medium text-slate-200 hover:text-sky-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileAction}
              className="mt-3 w-full min-h-11 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-sky-500 hover:to-blue-600 rounded-md cursor-pointer"
            >
              Get Free Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
