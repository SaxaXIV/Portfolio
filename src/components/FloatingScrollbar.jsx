import { useCallback, useEffect, useRef, useState } from 'react';

export default function FloatingScrollbar() {
  const [progress, setProgress] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);
  const trackRef = useRef(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      setIsScrollable(maxScroll > 80);
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollToClientY = useCallback((clientY) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)));
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: ratio * maxScroll, behavior: 'auto' });
  }, []);

  if (!isScrollable) return null;

  return (
    <div
      ref={trackRef}
      role="scrollbar"
      aria-label="Page vertical scroll position"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      tabIndex={0}
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        scrollToClientY(e.clientY);
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) scrollToClientY(e.clientY);
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
          e.preventDefault();
          window.scrollBy({
            top: e.key === 'PageDown' ? window.innerHeight * 0.85 : window.innerHeight * 0.35,
            behavior: 'smooth',
          });
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
          e.preventDefault();
          window.scrollBy({
            top: e.key === 'PageUp' ? -window.innerHeight * 0.85 : -window.innerHeight * 0.35,
            behavior: 'smooth',
          });
        } else if (e.key === 'Home') {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (e.key === 'End') {
          e.preventDefault();
          window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
        }
      }}
      className="fixed right-3 top-1/2 z-30 hidden h-36 w-[5px] -translate-y-1/2 cursor-pointer overflow-hidden rounded-full bg-black/15 transition-all duration-200 hover:w-[8px] md:block"
    >
      <div
        className="w-full rounded-full transition-colors duration-500"
        style={{
          height: '36px',
          backgroundColor: 'var(--ink-primary)',
          transform: `translateY(${progress * (144 - 36)}px)`,
        }}
      />
    </div>
  );
}
