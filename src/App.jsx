import { lazy, Suspense, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Crown, X } from 'lucide-react';
import { CollectionProvider, useCollection } from './context/CollectionContext';
import { TransitionProvider } from './context/TransitionContext';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import Preloader from './components/Preloader';
import TransitionOverlay from './components/TransitionOverlay';
import FloatingScrollbar from './components/FloatingScrollbar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsShowcase from './components/ProjectsShowcase';
import EditorialStory from './components/EditorialStory';
import CardGallery from './components/CardGallery';
import UnlockedArchiveList from './components/UnlockedArchiveList';
import EditorialFooter from './components/EditorialFooter';

gsap.registerPlugin(ScrollTrigger);

const CardDetailModal = lazy(() => import('./components/CardDetailModal'));
const CollectionDrawer = lazy(() => import('./components/CollectionDrawer'));
const GoldenCardModal = lazy(() => import('./components/GoldenCardModal'));

function PortfolioShell() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const reducedMotion = useReducedMotion();
  const {
    activeCard,
    isDrawerOpen,
    isGoldenOpen,
    isGoldenUnlocked,
    justUnlockedGolden,
    dismissGoldenBanner,
    openGoldenCard,
  } = useCollection();

  const isScrollLocked = !preloaderDone || Boolean(activeCard) || isDrawerOpen || isGoldenOpen;

  useSmoothScroll({
    disabled: reducedMotion,
    locked: isScrollLocked,
  });

  // Reference A dynamic scroll-driven theme transitions on <html>
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const themedSections = gsap.utils.toArray('[data-scroll-theme]');
    if (themedSections.length === 0) return undefined;

    if (window.scrollY < 80) {
      document.documentElement.setAttribute('data-theme', 'theme-1');
    }

    const triggers = themedSections.map((section) => {
      const themeName = section.getAttribute('data-scroll-theme') || 'theme-1';
      return ScrollTrigger.create({
        trigger: section,
        start: 'top 52%',
        end: 'bottom 52%',
        invalidateOnRefresh: true,
        onToggle: (self) => {
          if (self.isActive) {
            document.documentElement.setAttribute('data-theme', themeName);
          }
        },
      });
    });

    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleRefresh);

    return () => {
      window.removeEventListener('load', handleRefresh);
      triggers.forEach((t) => t.kill());
      document.documentElement.setAttribute('data-theme', 'theme-1');
    };
  }, [isGoldenUnlocked]);

  useEffect(() => {
    if (preloaderDone) {
      ScrollTrigger.refresh();
      if (window.scrollY < 80) {
        document.documentElement.setAttribute('data-theme', 'theme-1');
      }
    }
  }, [preloaderDone]);

  return (
    <div className="relative min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-500">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:bg-[#030303] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}
      <TransitionOverlay />
      <FloatingScrollbar />

      <Navbar />

      <main id="main-content">
        <Hero ready={preloaderDone} />
        <ProjectsShowcase />
        <EditorialStory />
        <CardGallery />
        <UnlockedArchiveList />
      </main>

      <EditorialFooter />

      <Suspense fallback={null}>
        <CardDetailModal />
        <CollectionDrawer />
        <GoldenCardModal />
      </Suspense>

      {/* Celebratory Golden XIV Unlock Notification */}
      {justUnlockedGolden && (
        <div
          role="status"
          className="fixed bottom-[5.25rem] right-4 z-40 max-w-sm rounded-[4px] border border-[#C99A00] bg-[#0D0B06] p-4 text-white shadow-2xl lg:bottom-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Crown className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C400]" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5C400]">
                  14 / 14 Complete
                </p>
                <p className="font-serif text-lg text-white">THE GOLDEN XIV Unlocked!</p>
                <p className="mt-0.5 font-mono text-[10px] text-white/65">
                  Master Archive unlocked below Collection.
                </p>
                <button
                  type="button"
                  onClick={openGoldenCard}
                  className="mt-2 bg-[#F5C400] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#030303] hover:bg-[#FFE082]"
                >
                  Inspect &amp; Download PNG
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={dismissGoldenBanner}
              aria-label="Dismiss Golden XIV notification"
              className="text-white/60 hover:text-white"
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
      <TransitionProvider>
        <PortfolioShell />
      </TransitionProvider>
    </CollectionProvider>
  );
}
