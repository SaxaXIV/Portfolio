import { useState } from 'react';
import { Layers, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useCollection } from '../context/CollectionContext';
import HoverCharLink from './HoverCharLink';

const NAV_ITEMS = [
  { num: '01.', label: 'Home', target: '#top' },
  { num: '02.', label: 'Projects', target: '#projects' },
  { num: '03.', label: 'Collection', target: '#collection', filter: 'All' },
  { num: '04.', label: 'About', target: '#about' },
  { num: '05.', label: 'Résumé', target: '#resume' },
  { num: '06.', label: 'Contact', target: '#contact' },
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

  const [activeNav, setActiveNav] = useState('Home');

  const handleNavClick = (item) => {
    setActiveNav(item.label);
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
    <>
      {/* Desktop Header inspired by Reference A (fixed clean editorial bar) */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-page)]/95 backdrop-blur-md transition-colors duration-500">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-10">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavClick(NAV_ITEMS[0])}
            className="flex shrink-0 items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono text-[11px] font-semibold tracking-wider text-[var(--ink-primary)]">
              XIV
            </span>
            <span className="font-serif text-xl tracking-tight text-[var(--ink-primary)]">
              {PROFILE.brand}
            </span>
          </button>

          {/* Reference A numbered italic links with dual-line character swap */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV_ITEMS.map((item) => (
              <HoverCharLink
                key={item.label}
                type="button"
                prefix={item.num}
                text={item.label}
                onClick={() => handleNavClick(item)}
                className="whitespace-nowrap text-[17px] text-[var(--ink-primary)]"
              />
            ))}
          </nav>

          {/* Right Controls: Collection Progress + Sound Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label={`${String(collectedCount).padStart(2, '0')} / ${totalCount} Experiences Collected — Open Drawer`}
              className={`relative flex items-center gap-2 overflow-hidden whitespace-nowrap border px-3 py-1.5 font-mono text-xs transition ${
                isGoldenUnlocked
                  ? 'border-[#C99A00] bg-[#F5C400] font-semibold text-[#030303]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[#C99A00]'
              }`}
            >
              <Layers className="h-3.5 w-3.5 text-[#C99A00]" />
              <span>
                {String(collectedCount).padStart(2, '0')} / {totalCount}
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] bg-[#C99A00] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute interface sound effects' : 'Enable interface sound effects'}
              title={soundEnabled ? 'Mute sound' : 'Enable sound'}
              className={`flex h-9 w-9 shrink-0 items-center justify-center border transition ${
                soundEnabled
                  ? 'border-[#C99A00] bg-[#F5C400]/20 text-[var(--ink-primary)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Fixed Bottom Frosted Navigation Bar (Reference A signature mobile nav) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-page)]/95 px-2.5 py-2 shadow-lg backdrop-blur-lg lg:hidden"
      >
        <div className="flex w-full items-center justify-between gap-1 overflow-x-auto px-1 py-1 no-scrollbar sm:justify-around sm:gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className="relative shrink-0 px-0.5 font-serif text-[13.5px] italic text-[var(--ink-primary)] sm:text-base"
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#C99A00]"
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
