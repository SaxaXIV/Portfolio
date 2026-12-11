import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Preloader({ onComplete }) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef(null);
  const topWordmarkRef = useRef(null);
  const barRef = useRef(null);
  const completedRef = useRef(false);
  const [percent, setPercent] = useState(0);

  const finishImmediately = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) {
      finishImmediately();
      return undefined;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        finishImmediately();
      },
    });

    const progressObj = { value: 0 };

    gsap.set(topWordmarkRef.current, { clipPath: 'inset(0% 100% 0% 0%)' });
    gsap.set(barRef.current, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(rootRef.current, { clipPath: 'inset(0% 0% 0% 0%)' });

    tl.to(progressObj, {
      value: 100,
      duration: 1.05,
      ease: 'power3.inOut',
      onUpdate: () => setPercent(Math.round(progressObj.value)),
    })
      .to(
        topWordmarkRef.current,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'power3.inOut',
        },
        0
      )
      .to(
        barRef.current,
        {
          scaleX: 1,
          duration: 1.05,
          ease: 'power3.inOut',
        },
        0
      )
      .to(rootRef.current, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.65,
        ease: 'power4.inOut',
      });

    return () => {
      tl.kill();
    };
  }, [finishImmediately, reducedMotion]);

  const handleSkip = () => {
    if (completedRef.current) return;
    gsap.killTweensOf([rootRef.current, topWordmarkRef.current, barRef.current]);
    gsap.to(rootRef.current, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.28,
      ease: 'power3.inOut',
      onComplete: finishImmediately,
    });
  };

  if (reducedMotion) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Opening SAXA XIV portfolio"
      className="fixed inset-0 z-[120] flex h-[100dvh] flex-col justify-between bg-[#030303] px-6 py-8 text-[#FFFFFF] lg:px-10"
    >
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
        <span>SAXA XIV // PORTFOLIO 2026</span>
        <button
          type="button"
          onClick={handleSkip}
          className="border border-white/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white transition hover:border-[#F5C400] hover:text-[#F5C400]"
        >
          Skip Intro
        </button>
      </div>

      {/* Reference A layered logo reveal: faint base + left-to-right clip-path white top layer */}
      <div className="mx-auto flex flex-col items-center text-center">
        <div className="relative select-none font-serif text-5xl tracking-[-0.03em] sm:text-7xl lg:text-8xl">
          <span aria-hidden="true" className="block text-white/[0.16]">
            J<span className="italic">o</span>sh<span className="italic">ua</span> K
            <span className="italic">yl</span>e <span className="italic text-[#F5C400]">XIV</span>
          </span>
          <span
            ref={topWordmarkRef}
            className="absolute inset-0 block text-[#FFFFFF]"
            style={{ clipPath: 'inset(0% 100% 0% 0%)' }}
          >
            J<span className="italic">o</span>sh<span className="italic">ua</span> K
            <span className="italic">yl</span>e <span className="italic text-[#F5C400]">XIV</span>
          </span>
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.26em] text-white/55">
          Building Experiences · 2026
        </p>
      </div>

      {/* Reference A bottom HI THERE! + thin 2px progress bar */}
      <div className="mx-auto w-full max-w-[1360px]">
        <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.24em] text-white/80">
          <span>HI THERE!</span>
          <span>{String(percent).padStart(3, '0')}%</span>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-white/15">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#FFFFFF]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
}
