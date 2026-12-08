import { useCallback, useState } from 'react';
import { ChecklistSection } from './components/ChecklistSection';
import { ComparisonSection } from './components/ComparisonSection';
import { CuriositiesSection } from './components/CuriositiesSection';
import { FinalShareSection } from './components/FinalShareSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PillarsSection } from './components/PillarsSection';
import { QuizSection } from './components/QuizSection';
import { ResilientImage } from './components/ResilientImage';
import { SurpriseModal } from './components/SurpriseModal';
import { SurprisesSection } from './components/SurprisesSection';
import { SITE_IMAGES } from './config/siteConfig';
import type { SurpriseId } from './data/content';

export default function App() {
  const [activeSurpriseId, setActiveSurpriseId] = useState<SurpriseId | null>(null);
  const [discoveredSurprises, setDiscoveredSurprises] = useState<SurpriseId[]>([]);

  const handleOpenSurprise = useCallback((id: SurpriseId) => {
    setActiveSurpriseId(id);
    setDiscoveredSurprises((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleCloseSurprise = useCallback(() => {
    setActiveSurpriseId(null);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent lg:bg-[#F8FAF8] text-[#14261C] isolate">
      {/* Mobile-only illustrated botanical nature background */}
      <div
        aria-hidden="true"
        className="lg:hidden fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#F2FBF4]"
      >
        <ResilientImage
          src={SITE_IMAGES.mobileBg}
          alt=""
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#F8FAF8]/38" />
      </div>

      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#15803D] focus:text-white focus:rounded-xl focus:font-semibold"
      >
        Pular para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection
          onOpenSurprise={handleOpenSurprise}
          discoveredSurprises={discoveredSurprises}
        />

        <PillarsSection onOpenSurprise={handleOpenSurprise} />

        <CuriositiesSection />

        <SurprisesSection
          onOpenSurprise={handleOpenSurprise}
          discoveredSurprises={discoveredSurprises}
        />

        <ChecklistSection onOpenSurprise={handleOpenSurprise} />

        <ComparisonSection />

        <QuizSection />

        <FinalShareSection onOpenSurprise={handleOpenSurprise} />
      </main>

      <SurpriseModal
        activeSurpriseId={activeSurpriseId}
        onClose={handleCloseSurprise}
        onSelectSurprise={handleOpenSurprise}
      />
    </div>
  );
}
