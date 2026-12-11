import { lazy, Suspense, useState } from 'react';
import { Crown, X } from 'lucide-react';
import { CollectionProvider, useCollection } from './context/CollectionContext';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecruiterBrief from './components/RecruiterBrief';
import CardGallery from './components/CardGallery';
import QuickSections from './components/QuickSections';
import FloatingDock from './components/FloatingDock';

const CardDetailModal = lazy(() => import('./components/CardDetailModal'));
const CollectionDrawer = lazy(() => import('./components/CollectionDrawer'));
const GoldenCardModal = lazy(() => import('./components/GoldenCardModal'));
const PackRipModal = lazy(() => import('./components/PackRipModal'));

function PortfolioShell() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const { justUnlockedGolden, dismissGoldenBanner, openGoldenCard } = useCollection();

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F5F5F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded focus:bg-[#F5C400] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#080808]"
      >
        Skip to main content
      </a>

      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <CustomCursor />
      <Navbar />

      <main id="main-content">
        <Hero />
        <RecruiterBrief />
        <CardGallery />
        <QuickSections />
      </main>

      <FloatingDock />

      <Suspense fallback={null}>
        <PackRipModal />
        <CardDetailModal />
        <CollectionDrawer />
        <GoldenCardModal />
      </Suspense>

      {/* Celebratory Golden XIV Unlock Notification */}
      {justUnlockedGolden && (
        <div
          role="status"
          className="fixed bottom-20 right-4 z-40 max-w-sm rounded-xl border border-[#F5C400] bg-[#161207]/95 p-4 shadow-[0_0_32px_rgba(245,196,0,0.28)] backdrop-blur-md"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Crown className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C400]" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5C400]">
                  14 / 14 Complete
                </p>
                <p className="font-display text-sm font-bold text-[#F5F5F5]">
                  THE GOLDEN XIV Unlocked!
                </p>
                <button
                  type="button"
                  onClick={openGoldenCard}
                  className="mt-2 rounded bg-[#F5C400] px-3 py-1 font-mono text-[11px] font-semibold text-[#080808] hover:bg-[#FFE082]"
                >
                  Inspect &amp; Download PNG
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={dismissGoldenBanner}
              aria-label="Dismiss Golden XIV notification"
              className="text-[#A0A0A0] hover:text-[#F5F5F5]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CollectionProvider>
      <PortfolioShell />
    </CollectionProvider>
  );
}
