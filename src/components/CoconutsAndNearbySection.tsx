import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Grid, Rows2, X } from 'lucide-react';
import {
  ALL_GALLERY_PHOTOS,
  GALLERY_CATEGORIES,
  GalleryCategory,
  NEARBY_PLACES,
} from '../data/farmMedia';
import { RevealBlock, RevealWords, SafeImage } from './EditorialMotion';

export function CoconutsAndNearbySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [expandedGrid, setExpandedGrid] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return ALL_GALLERY_PHOTOS;
    return ALL_GALLERY_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * Math.max(rail.clientWidth * 0.8, 320), behavior: 'smooth' });
  };

  return (
    <section className="bg-[#F8F4EF] text-[#303C39]">
      {/* Complete 55-Photo Gallery */}
      <div id="gallery" className="py-14 sm:py-18 border-b border-[#303C39]/14">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#303C39]/65 mb-2">
                Photo Gallery
              </p>
              <RevealWords
                as="h2"
                text="Inside Soma Farms."
                className="font-display text-[32px] sm:text-[42px] leading-[1.08] text-[#303C39]"
              />
            </div>

            <div className="flex items-center gap-2">
              {!expandedGrid && (
                <>
                  <button
                    type="button"
                    onClick={() => scrollRail(-1)}
                    aria-label="Scroll gallery left"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#303C39]/25 text-[#303C39] hover:bg-[#303C39] hover:text-[#F8F4EF] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRail(1)}
                    aria-label="Scroll gallery right"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#303C39]/25 text-[#303C39] hover:bg-[#303C39] hover:text-[#F8F4EF] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setExpandedGrid((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#303C39]/25 text-[12px] tracking-[0.04em] text-[#303C39] hover:bg-[#303C39] hover:text-[#F8F4EF] transition-colors cursor-pointer"
              >
                {expandedGrid ? (
                  <>
                    <Rows2 className="w-3.5 h-3.5" />
                    <span>Compact Strip</span>
                  </>
                ) : (
                  <>
                    <Grid className="w-3.5 h-3.5" />
                    <span>View All ({filteredPhotos.length})</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Architectural hairline category tabs */}
          <div className="flex items-center gap-5 overflow-x-auto pb-3 mb-6 border-b border-[#303C39]/14">
            {GALLERY_CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? ALL_GALLERY_PHOTOS.length
                  : ALL_GALLERY_PHOTOS.filter((p) => p.category === category).length;
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-2 text-[13px] whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#303C39] font-medium'
                      : 'text-[#303C39]/55 hover:text-[#303C39]'
                  }`}
                >
                  {category}{' '}
                  <span className="text-[11px] opacity-70">({count})</span>
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[13px] h-[2px] bg-[#303C39]" />
                  )}
                </button>
              );
            })}
          </div>

          {expandedGrid ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3">
              {filteredPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative aspect-[4/3] overflow-hidden bg-[#F3E8DA] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A961]"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          ) : (
            <div
              ref={railRef}
              className="grid grid-rows-2 grid-flow-col auto-cols-[190px] sm:auto-cols-[235px] gap-2.5 sm:gap-3 overflow-x-auto pb-3 scroll-smooth"
            >
              {filteredPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative aspect-[4/3] overflow-hidden bg-[#F3E8DA] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A961]"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <span className="sr-only">{photo.caption}</span>
                </button>
              ))}
            </div>
          )}

          <p className="text-[12px] text-[#303C39]/60 mt-3">Click any photo to enlarge.</p>
        </div>
      </div>

      {/* Compact Nearby Places Band */}
      <div id="nearby" className="py-12 sm:py-16">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-7">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#303C39]/65 mb-1.5">
              Nearby Places
            </p>
            <RevealWords
              as="h2"
              text="Temples & caves within reach."
              className="font-display text-[30px] sm:text-[38px] leading-[1.08] text-[#303C39]"
            />
          </div>

          <RevealBlock className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-y border-[#303C39]/14">
            {NEARBY_PLACES.map((place, idx) => (
              <div
                key={place.name}
                className={`py-4 sm:py-5 pr-4 ${
                  idx > 0 ? 'lg:border-l lg:border-[#303C39]/14 lg:pl-5' : ''
                }`}
              >
                <h3 className="font-display text-[22px] text-[#303C39] leading-tight">
                  {place.name}
                </h3>
                <p className="text-[12px] text-[#303C39]/70 mt-1">{place.tag}</p>
              </div>
            ))}
          </RevealBlock>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[90] bg-[#1C2422]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo"
            className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center text-[#F8F4EF] hover:text-[#C9A961] transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 w-11 h-11 inline-flex items-center justify-center bg-[#1C2422]/70 border border-[#F8F4EF]/20 text-[#F8F4EF] hover:text-[#C9A961] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center"
          >
            <img
              src={filteredPhotos[lightboxIndex].src}
              alt={filteredPhotos[lightboxIndex].caption}
              className="max-h-[78vh] w-auto object-contain"
            />
            <div className="mt-3 flex items-center justify-between w-full max-w-2xl text-[13px] text-[#F3E8DA]">
              <span>{filteredPhotos[lightboxIndex].caption}</span>
              <span className="text-[#C9A961] text-[12px]">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 w-11 h-11 inline-flex items-center justify-center bg-[#1C2422]/70 border border-[#F8F4EF]/20 text-[#F8F4EF] hover:text-[#C9A961] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
