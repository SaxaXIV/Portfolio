import { useEffect, useState } from 'react';

export default function FloatingScrollbar() {
  const [progress, setProgress] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);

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

  if (!isScrollable) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-3.5 top-1/2 z-30 hidden h-36 w-[5px] -translate-y-1/2 overflow-hidden rounded-full bg-black/10 transition-all duration-200 md:block"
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
