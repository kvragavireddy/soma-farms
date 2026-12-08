import { useEffect, useRef } from 'react';
import {
  CELEBRITY_VIDEO_URL,
  CELEBRITY_WALK_LOOP,
  COCONUT_FEATURE_IMAGES,
} from '../data/farmMedia';
import { CurvedScrollRibbon, RevealBlock, RevealWords, SafeImage } from './EditorialMotion';

export function PillarsAndReelSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const { startSec, endSec } = CELEBRITY_WALK_LOOP;

    const seekAndPlay = () => {
      if (video.currentTime < startSec || video.currentTime >= endSec) {
        video.currentTime = startSec;
      }
      void video.play().catch(() => {});
    };

    const handleTimeUpdate = () => {
      if (video.currentTime >= endSec || video.currentTime < startSec - 0.5) {
        video.currentTime = startSec;
      }
    };

    const handleEnded = () => {
      video.currentTime = startSec;
      void video.play().catch(() => {});
    };

    video.addEventListener('loadedmetadata', seekAndPlay);
    video.addEventListener('canplay', seekAndPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    if (video.readyState >= 1) {
      seekAndPlay();
    }

    return () => {
      video.removeEventListener('loadedmetadata', seekAndPlay);
      video.removeEventListener('canplay', seekAndPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <section id="visit">
      {/* Dark Forest Band: Repeating GIF-style loop of Brahmanandam walking */}
      <div className="bg-[#303C39] text-[#F8F4EF] pt-6 pb-16 sm:pb-20">
        <CurvedScrollRibbon />

        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <RevealBlock className="lg:col-span-7">
              <div className="relative bg-[#1C2422] overflow-hidden border border-[#F8F4EF]/15">
                <video
                  ref={videoRef}
                  src={CELEBRITY_VIDEO_URL}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Veteran actor Brahmanandam walking into Soma Farms"
                  className="w-full aspect-video object-cover bg-[#1C2422] pointer-events-none"
                />
              </div>
            </RevealBlock>

            <RevealBlock delayMs={90} className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9A961] mb-3">
                Notable Guest
              </p>
              <RevealWords
                as="h2"
                text="Visited by Brahmanandam."
                className="font-display text-[34px] sm:text-[44px] leading-[1.06] text-[#F8F4EF] mb-4"
              />
              <p className="text-[15px] text-[#BDC8C4] leading-[1.6]">
                A glimpse of the veteran Telugu actor strolling down the walkway and stepping into the farmhouse.
              </p>
            </RevealBlock>
          </div>
        </div>
      </div>

      {/* Warm Sand Band: Farm-Grown Coconuts */}
      <div id="coconuts" className="bg-[#F3E8DA] text-[#303C39] py-14 sm:py-16">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <RevealBlock className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#303C39]/65 mb-2">
                Farm Produce
              </p>
              <RevealWords
                as="h2"
                text="Farm-grown coconuts."
                className="font-display text-[32px] sm:text-[40px] leading-[1.08] text-[#303C39] mb-3"
              />
              <p className="text-[14px] text-[#303C39]/85 leading-[1.55]">
                Fresh coconuts harvested directly from our palms are available for sale alongside seasonal orchard produce.
              </p>
            </RevealBlock>

            <RevealBlock delayMs={80} className="lg:col-span-8 grid grid-cols-3 gap-3 sm:gap-4">
              {COCONUT_FEATURE_IMAGES.map((photo) => (
                <div
                  key={photo.src}
                  data-seal-cursor="SOMA FARMS · FRESH HARVEST · "
                  className="aspect-[4/5] overflow-hidden bg-[#F8F4EF]"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
                  />
                </div>
              ))}
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
