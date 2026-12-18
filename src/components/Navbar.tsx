import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

const NAV_ITEMS = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Testing & Dev' },
  { href: '#templates', label: 'Templates' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileAction = () => {
    setMobileOpen(false);
    onContactClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-black/95 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Left spacer on desktop so nav links stay visually balanced and centered */}
        <div className="hidden md:block w-36 shrink-0" aria-hidden="true" />

        {/* Centered clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-9 text-sm font-medium text-slate-300"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 text-slate-300 hover:text-white border-b border-transparent hover:border-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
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
        <div className="flex items-center justify-end md:w-36 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex items-center justify-center min-h-10 px-5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get Free Quote
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-slate-900 bg-black px-4 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-11 flex items-center text-base font-medium text-slate-200 hover:text-sky-400"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileAction}
              className="mt-2 w-full min-h-11 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-md cursor-pointer"
            >
              Get Free Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
