import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_WALL_LOGO_IMAGE } from '../data/farmMedia';
import { SafeImage } from './EditorialMotion';

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 700));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative h-[88vh] min-h-[540px] max-h-[860px] w-full overflow-hidden bg-[#F8F4EF] text-[#F8F4EF] flex flex-col justify-end"
    >
      {/* Main Hero Image: Bright close-up Soma Farms stone wall logo */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.14}px, 0) scale(${1 + scrollY * 0.00018})`,
        }}
      >
        <SafeImage
          src={HERO_WALL_LOGO_IMAGE}
          alt="Soma Farms logo mounted on the natural stone wall"
          loading="eager"
          className="w-full h-full object-cover object-[50%_42%] brightness-[1.16] contrast-[1.04] saturate-[1.1]"
        />
        {/* Light edge-only bottom scrim so the logo stays bright and vivid */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1C2422]/75 via-[#1C2422]/30 to-transparent" />
      </div>

      {/* Minimal bottom editorial bar */}
      <div className="relative z-10 w-full max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h1 className="font-display text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.06] text-[#F8F4EF] tracking-[0.01em] drop-shadow-sm">
          Peaceful greenery, farm experience &amp; homestay.
        </h1>

        <a
          href="#activities"
          aria-label="Scroll to activities"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#F8F4EF] hover:text-[#C9A961] transition-colors shrink-0"
        >
          <span>Explore</span>
          <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}
