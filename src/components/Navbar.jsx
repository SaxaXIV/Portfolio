import { useEffect, useState } from 'react';
import { Layers, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useCollection } from '../context/CollectionContext';
import { useTransition } from '../context/TransitionContext';
import HoverCharLink from './HoverCharLink';

const NAV_ITEMS = [
  { num: '01.', label: 'Home', target: '#top', transitionLabel: 'SAXA XIV' },
  { num: '02.', label: 'Projects', target: '#projects', transitionLabel: 'SELECTED WORK' },
  { num: '03.', label: 'About', target: '#about', transitionLabel: 'ABOUT ME' },
  { num: '04.', label: 'Collection', target: '#collection', filter: 'All', transitionLabel: 'THE ARCHIVE' },
  { num: '05.', label: 'Résumé', target: '#resume', cardSlug: 'the-credentials', transitionLabel: 'THE CREDENTIALS' },
  { num: '06.', label: 'Contact', target: '#contact', transitionLabel: 'LET’S CONNECT' },
];

export default function Navbar() {
  const {
    collectedCount,
    totalCount,
    isGoldenUnlocked,
    soundEnabled,
    toggleSound,
    setIsDrawerOpen,
    setActiveFilter,
    openCard,
    closeDetail,
  } = useCollection();

  const { triggerTransition } = useTransition();
  const [activeNav, setActiveNav] = useState('Home');

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;
    const sectionMap = [
      { id: 'top', label: 'Home' },
      { id: 'projects', label: 'Projects' },
      { id: 'about', label: 'About' },
      { id: 'collection', label: 'Collection' },
      { id: 'contact', label: 'Contact' },
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const found = sectionMap.find((s) => s.id === visible[0].target.id);
          if (found) setActiveNav(found.label);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    sectionMap.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (item, e) => {
    setActiveNav(item.label);
    triggerTransition({
      label: item.transitionLabel,
      clickEvent: e,
      onMidpoint: () => {
        if (item.cardSlug) {
          openCard(item.cardSlug, null, 'expand', { collectOnOpen: false });
          return;
        }
        closeDetail();
        if (item.filter) {
          setActiveFilter(item.filter);
        }
        const el = document.querySelector(item.target);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      },
    });
  };

  return (
    <>
      {/* Reference A Transparent Floating 3-Track Header on Desktop (lg+), clean frosted bar on Mobile */}
      <header
        className="sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-500 lg:backdrop-blur-none"
        style={{ backgroundColor: 'color-mix(in srgb, var(--bg-page) 88%, transparent)' }}
      >
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 lg:h-[92px] lg:grid-cols-[2fr_4.5fr_1.5fr] lg:px-10">
          {/* Left Track: Brand on mobile, 01. Home on Desktop */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => handleNavClick(NAV_ITEMS[0], e)}
              className="flex shrink-0 items-center gap-2 text-left lg:hidden"
              aria-label="SAXA XIV — Back to top"
            >
              <span className="font-serif text-xl italic tracking-tight text-[var(--ink-primary)]">
                {PROFILE.brand}
              </span>
            </button>

            <div className="hidden lg:block">
              <HoverCharLink
                type="button"
                prefix={NAV_ITEMS[0].num}
                text={NAV_ITEMS[0].label}
                onClick={(e) => handleNavClick(NAV_ITEMS[0], e)}
                className={`whitespace-nowrap text-[21px] text-[var(--ink-primary)] transition-opacity ${
                  activeNav === 'Home' ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                }`}
              />
            </div>
          </div>

          {/* Center Track: Reference A Numbered Italic Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_ITEMS.slice(1).map((item) => (
              <HoverCharLink
                key={item.label}
                type="button"
                prefix={item.num}
                text={item.label}
                onClick={(e) => handleNavClick(item, e)}
                className={`whitespace-nowrap text-[21px] text-[var(--ink-primary)] transition-opacity ${
                  activeNav === item.label ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                }`}
              />
            ))}
          </nav>

          {/* Right Track: Quiet Collection Counter + Crisp Square Sound Toggle */}
          <div className="flex shrink-0 items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label={`${String(collectedCount).padStart(2, '0')} / ${totalCount} Experiences Collected — Open Drawer`}
              className={`relative flex items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-[4px] border px-2.5 py-1.5 font-mono text-[11px] tracking-[0.12em] transition ${
                isGoldenUnlocked
                  ? 'border-[#C99A00] bg-[#F5C400] font-semibold text-[#030303]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 text-[var(--ink-primary)] backdrop-blur-sm hover:border-[var(--border-strong)]'
              }`}
            >
              <Layers className="h-3 w-3 text-[#C99A00]" />
              <span>
                {String(collectedCount).padStart(2, '0')} / {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute interface sound effects' : 'Enable interface sound effects'}
              title={soundEnabled ? 'Mute sound' : 'Enable sound'}
              className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[4px] border transition ${
                soundEnabled
                  ? 'border-[#C99A00] bg-[#F5C400]/20 text-[var(--ink-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 text-[var(--ink-secondary)] backdrop-blur-sm hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Fixed Bottom Frosted Navigation Bar (Safe-area + 44px touch targets) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-3 z-40 flex items-center justify-center rounded-[6px] border border-[var(--border-strong)] px-2 py-1.5 shadow-lg backdrop-blur-lg lg:hidden"
        style={{
          bottom: 'max(0.75rem, env(safe-area-inset-bottom))',
          backgroundColor: 'color-mix(in srgb, var(--bg-page) 94%, transparent)',
        }}
      >
        <div className="flex w-full items-center justify-between gap-1 overflow-x-auto px-1 no-scrollbar sm:justify-around sm:gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={(e) => handleNavClick(item, e)}
                className="relative flex min-h-[42px] shrink-0 items-center px-1.5 font-serif text-[13.5px] italic text-[var(--ink-primary)] transition-transform active:scale-95 sm:text-base"
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#C99A00]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
