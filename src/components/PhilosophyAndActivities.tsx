import { ESSENTIAL_POINTS, FARM_SPACES } from '../data/farmMedia';
import { RevealBlock, RevealWords, SafeImage } from './EditorialMotion';

export function PhilosophyAndActivities() {
  return (
    <section id="activities" className="bg-[#F8F4EF] text-[#303C39] py-14 sm:py-20">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Core facts stated once in a crisp architectural strip */}
        <RevealBlock className="grid grid-cols-1 md:grid-cols-3 border-y border-[#303C39]/14 mb-14 sm:mb-16">
          {ESSENTIAL_POINTS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-5 sm:py-6 ${
                idx > 0 ? 'border-t md:border-t-0 md:border-l border-[#303C39]/14 md:pl-7' : ''
              } ${idx < 2 ? 'md:pr-7' : ''}`}
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#303C39]/60 mb-1.5">
                {item.label}
              </p>
              <p className="text-[14px] text-[#303C39] leading-[1.45]">{item.detail}</p>
            </div>
          ))}
        </RevealBlock>

        {/* Activities & Stay Header */}
        <div className="mb-8 sm:mb-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#303C39]/65 mb-2">
            Activities &amp; Stay
          </p>
          <RevealWords
            as="h2"
            text="Spaces across the farm."
            className="font-display text-[32px] sm:text-[42px] leading-[1.08] text-[#303C39]"
          />
        </div>

        {/* Compact 3x2 grid using real property photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {FARM_SPACES.map((space, idx) => (
            <RevealBlock key={space.id} delayMs={idx * 45} className="group flex flex-col">
              <div
                data-seal-cursor="SOMA FARMS · VIEW SPACE · "
                className="relative aspect-[4/3] overflow-hidden bg-[#F3E8DA] mb-4"
              >
                <SafeImage
                  src={space.image}
                  alt={space.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="font-display text-[24px] leading-[1.15] text-[#303C39] mb-1">
                {space.title}
              </h3>
              <p className="text-[14px] text-[#303C39]/80 leading-[1.45]">{space.note}</p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
