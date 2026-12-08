import React, { useEffect, useRef, useState } from 'react';
import { Leaf } from 'lucide-react';

interface RollingTextProps {
  text: string;
  className?: string;
}

/**
 * Dual-layer rolling character animation inspired by Casa Tori's hover choreography.
 */
export function RollingText({ text, className = '' }: RollingTextProps) {
  const chars = Array.from(text);

  return (
    <span className={`soma-roll ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="soma-roll__track soma-roll__orig" aria-hidden="true">
        {chars.map((char, idx) => (
          <span
            key={`o-${idx}`}
            className="soma-roll__char"
            style={{ transitionDelay: `${Math.min(idx * 18, 260)}ms` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
      <span className="soma-roll__track soma-roll__clone" aria-hidden="true">
        {chars.map((char, idx) => (
          <span
            key={`c-${idx}`}
            className="soma-roll__char"
            style={{ transitionDelay: `${Math.min(idx * 18, 260)}ms` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
}

interface RevealWordsProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delayMs?: number;
}

/**
 * Scroll-triggered word-by-word editorial reveal using compositor-only transform and opacity.
 */
export function RevealWords({
  text,
  as: Tag = 'h2',
  className = '',
  delayMs = 0,
}: RevealWordsProps) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <Tag ref={ref} className={`text-balance ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-top mr-[0.26em] pb-[0.06em]"
        >
          <span
            className="inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 105%, 0)',
              transitionDelay: `${delayMs + Math.min(idx * 42, 420)}ms`,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function RevealBlock({ children, className = '', delayMs = 0 }: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
        transitionDelay: `${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

interface CurvedScrollRibbonProps {
  text?: string;
}

/**
 * Scroll-linked curved SVG typography accent matching Casa Tori's editorial ribbon.
 */
export function CurvedScrollRibbon({
  text = 'SOMA FARMS · EARTH · STILLNESS · GREENERY · ',
}: CurvedScrollRibbonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;

    const updateOffset = () => {
      const el = containerRef.current;
      const tp = textPathRef.current;
      if (!el || !tp) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.max(-0.4, Math.min(1.4, (vh - rect.top) / (vh + rect.height)));
      const offset = -18 + progress * 24;
      tp.setAttribute('startOffset', `${offset.toFixed(2)}%`);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const repeated = `${text}${text}`;

  return (
    <div ref={containerRef} className="w-full overflow-hidden py-4 select-none" aria-hidden="true">
      <svg viewBox="0 0 1440 120" className="w-full h-16 sm:h-20 md:h-24 overflow-visible">
        <defs>
          <path
            id="soma-curved-path"
            d="M -120 75 Q 360 15, 720 68 T 1560 55"
            fill="none"
          />
        </defs>
        <text
          className="fill-[#BDC8C4]/75 font-sans text-[12px] tracking-[0.28em] font-light"
        >
          <textPath ref={textPathRef} href="#soma-curved-path" startOffset="-8%">
            {repeated}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

/**
 * Rotating circular antique-brass seal cursor shown over featured media on desktop pointers.
 */
export function LuxurySealCursor() {
  const sealRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState('SOMA FARMS · EXPLORE · STILLNESS · ');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduced.matches) return;

    setEnabled(true);

    let targetX = -200;
    let targetY = -200;
    let curX = -200;
    let curY = -200;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      if (sealRef.current) {
        sealRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target as HTMLElement | null;
      const sealHost = target?.closest('[data-seal-cursor]') as HTMLElement | null;
      if (sealHost) {
        setActive(true);
        const customText = sealHost.getAttribute('data-seal-cursor');
        if (customText && customText.trim().length > 0) {
          setLabel(customText);
        }
      } else {
        setActive(false);
      }
    };

    const onLeave = () => setActive(false);

    rafId = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={sealRef}
      aria-hidden="true"
      className="fixed left-0 top-0 pointer-events-none z-50 -ml-[54px] -mt-[54px] w-[108px] h-[108px] will-change-transform"
    >
      <div
        className={`relative w-full h-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-12'
        }`}
      >
        <div className="absolute inset-[22%] rounded-full bg-[#1C2422]/35 backdrop-blur-sm border border-[#C9A961]/30" />
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#C9A961] soma-seal-spin">
          <defs>
            <path
              id="soma-seal-circle"
              d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
            />
          </defs>
          <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="0.65" opacity="0.85" />
          <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="0.45" opacity="0.45" />
          <text
            fill="currentColor"
            fontSize="6.4"
            letterSpacing="1.65"
            className="font-sans uppercase"
          >
            <textPath href="#soma-seal-circle">{label}</textPath>
          </text>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-[#F8F4EF]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="square"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Zero-broken-image visual container with earthy fallback surface.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Soma Farms',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#303C39] via-[#2C3B2D] to-[#1C2422] text-[#F8F4EF] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-7 h-7 text-[#C9A961] mb-3 opacity-80" strokeWidth={1.3} />
        <span className="font-display text-xl tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
