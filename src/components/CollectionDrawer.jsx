import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Circle, Crown, RotateCcw, X } from 'lucide-react';
import { useCollection } from '../context/CollectionContext';

export default function CollectionDrawer() {
  const {
    cards,
    collectedIds,
    collectedCount,
    totalCount,
    isGoldenUnlocked,
    isDrawerOpen,
    setIsDrawerOpen,
    openCard,
    openGoldenCard,
    resetCollection,
  } = useCollection();

  const [confirmingReset, setConfirmingReset] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!isDrawerOpen) {
      setConfirmingReset(false);
      return undefined;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => drawerRef.current?.focus(), 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen, setIsDrawerOpen]);

  if (!isDrawerOpen) return null;

  const handleConfirmReset = () => {
    resetCollection();
    setConfirmingReset(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/90 p-3 backdrop-blur-md sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setIsDrawerOpen(false);
      }}
    >
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        tabIndex={-1}
        className="grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-xl border border-[#303030] bg-[#111111] shadow-2xl outline-none md:grid-cols-12"
      >
        {/* Left Visual Panel (inspired by fanned card-back silhouette display) */}
        <div className="relative flex flex-col justify-between border-b border-[#303030] bg-[#080808] p-6 md:col-span-5 md:border-b-0 md:border-r">
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-[#B89A55]">
            <span>SAXA XIV // ARCHIVE</span>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Close collection drawer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#303030] bg-[#191919] text-[#F5F5F5] hover:border-[#F5C400] hover:text-[#F5C400] md:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Fanned card-back visual */}
          <div className="relative my-8 flex h-44 items-center justify-center sm:h-52">
            <div className="absolute h-40 w-28 -translate-x-7 -rotate-12 rounded-lg border border-[#303030] bg-[#141414] p-3">
              <span className="font-mono text-[10px] text-[#606060]">XIV</span>
            </div>
            <div className="relative z-10 flex h-44 w-32 rotate-6 flex-col justify-between rounded-lg border border-[#F5C400]/70 bg-[#191919] p-3.5 shadow-xl">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#F5C400]">
                SAXA
              </span>
              <div className="text-center font-display text-2xl font-bold text-[#F5C400]">XIV</div>
              <span className="text-right font-mono text-[10px] text-[#B89A55]">
                {String(collectedCount).padStart(2, '0')}/{totalCount}
              </span>
            </div>
          </div>

          <div>
            <h2 id="drawer-title" className="font-display text-2xl font-bold text-[#F5F5F5]">
              {String(collectedCount).padStart(2, '0')} / {totalCount} Collected
            </h2>
            <p className="mt-1.5 font-serif text-base italic text-[#A0A0A0]">
              Collect all 14 experiences throughout the portfolio to unlock THE GOLDEN XIV.
            </p>

            {/* Secret Golden Slot */}
            <div className="mt-4 rounded-lg border border-[#303030] bg-[#111111] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Crown
                    className={`h-4 w-4 ${isGoldenUnlocked ? 'text-[#F5C400]' : 'text-[#606060]'}`}
                  />
                  <span className="font-display text-sm font-semibold text-[#F5F5F5]">
                    THE GOLDEN XIV
                  </span>
                </div>
                {isGoldenUnlocked ? (
                  <button
                    type="button"
                    onClick={openGoldenCard}
                    className="rounded bg-[#F5C400] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#080808] hover:bg-[#FFE082]"
                  >
                    Open Reward
                  </button>
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A0A0A0]">
                    Locked
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Checklist & Reset Controls */}
        <div className="flex max-h-[60vh] flex-col md:col-span-7 md:max-h-[92vh]">
          <div className="flex items-center justify-between border-b border-[#303030] px-5 py-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
              All 14 Experience Cards
            </span>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Close collection drawer"
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-[#303030] bg-[#191919] text-[#F5F5F5] hover:border-[#F5C400] hover:text-[#F5C400] md:flex"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto p-5">
            {cards.map((card) => {
              const collected = collectedIds.includes(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => openCard(card)}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition ${
                    collected
                      ? 'border-[#F5C400]/50 bg-[#17150E] hover:border-[#F5C400]'
                      : 'border-[#303030] bg-[#161616] hover:border-[#B89A55]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {collected ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5C400]" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-[#555555]" />
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-[#F5F5F5]">
                        <span className="mr-2 font-mono text-xs text-[#B89A55]">
                          {card.number}
                        </span>
                        {card.title}
                      </p>
                      <p className="truncate font-mono text-[10px] uppercase tracking-wider text-[#A0A0A0]">
                        {card.category} · {card.rarity}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-[#F5C400]">
                    {collected ? 'Collected' : 'Open'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Reset Collection with Confirmation */}
          <div className="border-t border-[#303030] bg-[#0D0D0D] px-5 py-4">
            {!confirmingReset ? (
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-[#A0A0A0]">
                  Progress is saved locally in your browser.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  disabled={collectedCount === 0}
                  className="inline-flex items-center gap-1.5 rounded border border-[#303030] bg-[#191919] px-3 py-1.5 font-mono text-xs text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Collection</span>
                </button>
              </div>
            ) : (
              <div
                role="alertdialog"
                aria-label="Confirm resetting collection progress"
                className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-xs font-medium text-[#FFE082]">
                  Reset all {collectedCount} collected cards back to 00 / 14?
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="rounded border border-[#303030] bg-[#191919] px-3 py-1.5 font-mono text-xs text-[#F5F5F5] hover:border-[#B89A55]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="rounded border border-[#F5C400] bg-[#F5C400] px-3 py-1.5 font-mono text-xs font-semibold text-[#080808] hover:bg-[#FFE082]"
                  >
                    Confirm Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
