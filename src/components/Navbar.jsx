import { useState } from 'react';
import { Layers, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useCollection } from '../context/CollectionContext';

const NAV_ITEMS = [
  { label: 'Collection', target: '#collection', filter: 'All' },
  { label: 'Projects', target: '#projects' },
  { label: 'Experience', target: '#experience' },
  { label: 'About', target: '#about' },
  { label: 'Résumé', target: '#resume' },
  { label: 'Contact', target: '#contact' },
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
    closeDetail,
  } = useCollection();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (item) => {
    setMobileOpen(false);
    closeDetail();
    if (item.filter) {
      setActiveFilter(item.filter);
    }
    const el = document.querySelector(item.target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const progressPct = Math.round((collectedCount / totalCount) * 100);

  return (
    <header className="sticky top-0 z-40 border-b border-[#303030] bg-[#080808]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand lockup */}
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              closeDetail();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 rounded py-1 text-left transition hover:opacity-90"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#F5C400]/60 bg-[#111111] font-display text-xs font-bold tracking-wider text-[#F5C400]">
              XIV
            </span>
            <span className="font-display text-base font-bold tracking-[0.14em] text-[#F5F5F5] sm:text-lg">
              {PROFILE.brand}
            </span>
          </a>
          <span className="hidden whitespace-nowrap border-l border-[#303030] pl-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A0A0A0] xl:inline-block">
            {PROFILE.portfolioLabel}
          </span>
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item)}
              className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.16em] text-[#A0A0A0] transition hover:text-[#F5C400]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right utility controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute interface sound effects' : 'Enable interface sound effects'}
            title={soundEnabled ? 'Sound On' : 'Sound Off'}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded border transition ${
              soundEnabled
                ? 'border-[#F5C400] bg-[#F5C400]/10 text-[#F5C400]'
                : 'border-[#303030] bg-[#111111] text-[#A0A0A0] hover:border-[#B89A55] hover:text-[#F5F5F5]'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            aria-label={`${String(collectedCount).padStart(2, '0')} / ${totalCount} Experiences Collected — Open Drawer`}
            className={`group relative flex shrink-0 items-center gap-2 overflow-hidden whitespace-nowrap rounded border px-3 py-1.5 font-mono text-xs transition ${
              isGoldenUnlocked
                ? 'border-[#F5C400] bg-[#F5C400]/15 text-[#FFE082]'
                : 'border-[#303030] bg-[#111111] text-[#F5F5F5] hover:border-[#F5C400]'
            }`}
          >
            <Layers className="h-3.5 w-3.5 text-[#F5C400]" />
            <span className="tracking-wider">
              {String(collectedCount).padStart(2, '0')} / {totalCount}
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[2px] bg-[#F5C400] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded border border-[#303030] bg-[#111111] text-[#F5F5F5] transition hover:border-[#F5C400] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#303030] bg-[#111111] px-4 py-4 lg:hidden"
        >
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#B89A55]">
            {PROFILE.portfolioLabel} · {PROFILE.concept}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className="rounded border border-[#303030] bg-[#191919] px-3 py-2.5 text-left font-mono text-xs uppercase tracking-[0.14em] text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
