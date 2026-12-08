import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RollingText } from './EditorialMotion';

const NAV_LINKS = [
  { label: 'Activities', href: '#activities' },
  { label: 'Produce', href: '#coconuts' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Nearby', href: '#nearby' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 60);

      if (currentY > 220 && currentY > lastY + 8 && !mobileOpen) {
        setHidden(true);
      } else if (currentY < lastY - 6 || currentY <= 80) {
        setHidden(false);
      }

      lastY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-[#F8F4EF]/95 backdrop-blur-md border-b border-[#303C39]/12 text-[#303C39] py-3'
            : 'bg-gradient-to-b from-[#1C2422]/45 to-transparent text-[#F8F4EF] py-4'
        }`}
      >
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-2xl sm:text-[26px] tracking-[0.02em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A961]"
          >
            Soma Farms
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[14px] font-light tracking-[0.02em]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A961]"
              >
                <RollingText text={item.label} />
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 ${
                    scrolled ? 'bg-[#303C39]' : 'bg-[#F8F4EF]'
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A961] ${
                scrolled
                  ? 'border border-[#303C39]/35 text-[#303C39] hover:bg-[#303C39] hover:text-[#F8F4EF]'
                  : 'border border-[#F8F4EF]/55 text-[#F8F4EF] hover:bg-[#F8F4EF] hover:text-[#303C39]'
              }`}
            >
              <RollingText text="Contact Us" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 focus-visible:outline-2 focus-visible:outline-[#C9A961]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 md:hidden bg-[#1C2422] text-[#F8F4EF] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="h-full flex flex-col justify-between px-6 pt-24 pb-10">
          <nav className="flex flex-col border-t border-[#F8F4EF]/15">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-3xl py-4 border-b border-[#F8F4EF]/15 text-[#F8F4EF] hover:text-[#C9A961] transition-colors min-h-[44px]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center w-full py-3.5 border border-[#F8F4EF]/40 text-[#F8F4EF] text-sm font-medium tracking-wide min-h-[44px]"
          >
            Contact Us
          </a>
        </div>
      </div>
    </>
  );
}
