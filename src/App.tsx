import { useEffect, useState } from 'react';
import { LuxurySealCursor } from './components/EditorialMotion';
import { PreloaderCurtain } from './components/PreloaderCurtain';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophyAndActivities } from './components/PhilosophyAndActivities';
import { PillarsAndReelSection } from './components/PillarsAndReelSection';
import { CoconutsAndNearbySection } from './components/CoconutsAndNearbySection';
import { FaqContactFooter } from './components/FaqContactFooter';

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F4EF] text-[#303C39] relative selection:bg-[#303C39] selection:text-[#F8F4EF]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <div className="soma-grain-overlay" aria-hidden="true" />
      <LuxurySealCursor />
      <PreloaderCurtain />
      <Navbar />

      <main>
        <HeroSection />
        <PhilosophyAndActivities />
        <PillarsAndReelSection />
        <CoconutsAndNearbySection />
        <FaqContactFooter />
      </main>
    </div>
  );
}
