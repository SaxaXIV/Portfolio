import { useEffect, useState } from 'react';
import { Check, Layers, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useCollection } from '../context/CollectionContext';

export default function FloatingDock() {
  const { collectedCount, totalCount, setIsDrawerOpen } = useCollection();
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Reveal dock after scrolling past the initial hero fold so hero CTAs are never overlapped on small viewports
      setVisible(window.scrollY > 240);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-3">
      <div className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-[#303030] bg-[#111111]/95 p-1.5 shadow-2xl backdrop-blur-md">
        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Open to new opportunities — copy email address"
          className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-4 py-2 font-display text-xs font-semibold text-[#080808] transition hover:bg-[#F5C400]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Mail is copied!</span>
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              <span className="truncate">Open to new opportunities</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          aria-label="Open experience collection drawer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#303030] bg-[#191919] px-3.5 py-2 font-mono text-xs text-[#F5C400] transition hover:border-[#F5C400]"
        >
          <Layers className="h-3.5 w-3.5" />
          <span>
            {String(collectedCount).padStart(2, '0')}/{totalCount}
          </span>
        </button>
      </div>
    </div>
  );
}
