import { useState } from 'react';
import { MapPin, Phone, Plus } from 'lucide-react';
import {
  CONTACT_PHONE,
  CONTACT_TEL,
  FAQ_ITEMS,
  MAPS_LINK,
} from '../data/farmMedia';
import { RevealBlock, RevealWords } from './EditorialMotion';
import { SomaLocationMap } from './SomaLocationMap';

export function FaqContactFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Interactive FAQ Section */}
      <section id="faq" className="bg-[#F3E8DA] text-[#303C39] py-14 sm:py-18">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <RevealBlock className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#303C39]/65 mb-2">
                FAQ
              </p>
              <RevealWords
                as="h2"
                text="Common questions."
                className="font-display text-[32px] sm:text-[40px] leading-[1.08] text-[#303C39]"
              />
            </RevealBlock>

            <div className="lg:col-span-8 border-t border-[#303C39]/18">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="border-b border-[#303C39]/18">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#C9A961]"
                    >
                      <span className="font-display text-[21px] sm:text-[24px] leading-[1.2] text-[#303C39] group-hover:text-[#1C2422] transition-colors">
                        {item.question}
                      </span>
                      <Plus
                        className={`w-4 h-4 text-[#303C39] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? 'rotate-45 text-[#1C2422]' : 'rotate-0'
                        }`}
                        strokeWidth={1.6}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 pb-4' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-[14px] text-[#303C39]/85 leading-[1.55] pr-6">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* High-Visibility Location Map & Single Contact Section */}
      <section id="directions" className="bg-[#F8F4EF] text-[#303C39] py-16 sm:py-20 border-t border-[#303C39]/14">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Prominent Interactive Google Maps Rectangle Box */}
            <div className="lg:col-span-8 flex flex-col">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#303C39]/65 mb-2">
                Location &amp; Directions
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] leading-[1.08] text-[#303C39] mb-3">
                Find us on Google Maps.
              </h2>
              <p className="flex items-start gap-2 text-[14px] text-[#303C39]/85 mb-5">
                <MapPin className="w-4 h-4 text-[#303C39] shrink-0 mt-0.5" strokeWidth={1.6} />
                <span>Durvesi, near Koratamaddi, Kurnool District, Andhra Pradesh — 518511</span>
              </p>

              <SomaLocationMap />
              <p className="text-[12px] text-[#303C39]/65 mt-2.5">
                Drag or zoom to explore the area, or click the map to open Google Maps.
              </p>
            </div>

            {/* Single Clear Contact Card */}
            <div
              id="contact"
              className="lg:col-span-4 bg-[#303C39] text-[#F8F4EF] p-7 sm:p-9 flex flex-col justify-center scroll-mt-24"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9A961] mb-3">
                Contact
              </p>
              <h3 className="font-display text-[30px] sm:text-[34px] leading-[1.1] text-[#F8F4EF] mb-5">
                Reach out for bookings &amp; farm produce.
              </h3>

              <a
                href={CONTACT_TEL}
                className="inline-flex items-center gap-3 font-display text-[32px] sm:text-[36px] leading-none text-[#F8F4EF] hover:text-[#C9A961] transition-colors mb-5 whitespace-nowrap"
              >
                <Phone className="w-6 h-6 text-[#C9A961] shrink-0" strokeWidth={1.5} />
                <span>{CONTACT_PHONE}</span>
              </a>

              <p className="text-[14px] text-[#BDC8C4] leading-[1.6]">
                All stay and coconut rates are negotiable. Call or message us for dates and further details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#1C2422] text-[#BDC8C4] py-7">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px]">
          <span className="font-display text-lg text-[#F8F4EF]">Soma Farms</span>
          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-[#F8F4EF] transition-colors">
              Contact Us
            </a>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F8F4EF] transition-colors"
            >
              Google Maps
            </a>
            <span>© {new Date().getFullYear()} Soma Farms</span>
          </div>
        </div>
      </footer>
    </>
  );
}
