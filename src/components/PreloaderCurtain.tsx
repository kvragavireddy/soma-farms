import { useEffect, useRef, useState } from 'react';

const GREETINGS = ['Namaste', 'Swagatam', 'Welcome'];

interface PreloaderCurtainProps {
  onComplete?: () => void;
}

/**
 * Atmospheric morning-mist preloader inspired by Casa Tori's entrance curtain.
 * Auto-lifts smoothly and can be dismissed immediately via click or Escape.
 */
export function PreloaderCurtain({ onComplete }: PreloaderCurtainProps) {
  const [phase, setPhase] = useState<'active' | 'exiting' | 'done'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'active';
  });
  const [wordIndex, setWordIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.();
      return;
    }

    const wordTimer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 440);

    const startTime = performance.now();
    const duration = 850;
    let rafProg = 0;

    const animateProgress = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafProg = requestAnimationFrame(animateProgress);
      } else {
        setPhase('exiting');
      }
    };

    rafProg = requestAnimationFrame(animateProgress);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPhase('exiting');
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearInterval(wordTimer);
      cancelAnimationFrame(rafProg);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [phase, onComplete]);

  useEffect(() => {
    if (phase !== 'exiting') return;
    const timer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 850);
    return () => window.clearTimeout(timer);
  }, [phase, onComplete]);

  // Subtle rising botanical mist canvas matching Casa Tori's smoke/mist atmosphere
  useEffect(() => {
    if (phase === 'done') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const puffs = Array.from({ length: 18 }, (_, idx) => ({
      x: width * (0.2 + (idx % 5) * 0.15 + (Math.random() - 0.5) * 0.08),
      y: height * (0.35 + Math.random() * 0.75),
      r: 95 + Math.random() * 115,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.35 + Math.random() * 0.45),
      alpha: 0.05 + Math.random() * 0.08,
    }));

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of puffs) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -p.r) {
          p.y = height + p.r * 0.6;
        }
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grad.addColorStop(0, `rgba(220, 230, 224, ${p.alpha})`);
        grad.addColorStop(0.55, `rgba(189, 200, 196, ${p.alpha * 0.45})`);
        grad.addColorStop(1, 'rgba(28, 36, 34, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      onClick={() => setPhase('exiting')}
      role="status"
      aria-label="Entering Soma Farms"
      className={`fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#1C2422] text-[#F8F4EF] transition-transform duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer select-none ${
        phase === 'exiting' ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <p className="font-sans text-[11px] tracking-[0.26em] uppercase text-[#BDC8C4] mb-4 transition-opacity duration-300">
          {GREETINGS[wordIndex]}
        </p>
        <span className="font-display text-4xl sm:text-5xl tracking-[0.04em] text-[#F8F4EF]">
          Soma Farms
        </span>
        <div className="mt-8 w-40 h-px bg-[#F8F4EF]/15 overflow-hidden">
          <div
            className="h-full bg-[#C9A961] transition-transform duration-150 origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
