import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const INTRO_SESSION_KEY = 'saxa_xiv_intro_seen_v2';

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch {
    // Ignore storage unavailability
  }
}

export default function Preloader({ onComplete }) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const finishIntro = useCallback(() => {
    markIntroSeen();
    setExiting(true);
    setTimeout(onComplete, 240);
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion || hasSeenIntro()) {
      onComplete();
      return undefined;
    }

    let step = 0;
    const totalSteps = 8;
    const intervalId = setInterval(() => {
      step += 1;
      setProgress(Math.min(100, Math.round((step / totalSteps) * 100)));
      if (step >= totalSteps) {
        clearInterval(intervalId);
        finishIntro();
      }
    }, 55);

    return () => clearInterval(intervalId);
  }, [finishIntro, onComplete, reducedMotion]);

  const handleSkip = () => {
    markIntroSeen();
    setExiting(true);
    onComplete();
  };

  return (
    <div
      role="status"
      aria-label="Loading SAXA XIV portfolio"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#030303] px-6 py-8 text-[#FFFFFF] transition-opacity duration-300 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-white/60">
        <span>SAXA XIV // PORTFOLIO 2026</span>
        <button
          type="button"
          onClick={handleSkip}
          className="border border-white/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white transition hover:border-[#F5C400] hover:text-[#F5C400]"
        >
          Skip Intro
        </button>
      </div>

      {/* Reference A signature centered wordmark lockup */}
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="font-serif text-4xl tracking-tight text-white sm:text-6xl">
          J<span className="italic">o</span>sh<span className="italic">ua</span> K
          <span className="italic">yl</span>e{' '}
          <span className="mx-2 font-mono text-xl text-[#F5C400] sm:text-2xl">*</span>{' '}
          <span className="font-mono text-xl text-white/70 sm:text-2xl">&lt;/&gt;</span>
        </p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.26em] text-white/55">
          The Experience Collection
        </p>
      </div>

      {/* Reference A bottom HI THERE! + thin edge progress bar */}
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.24em] text-white/80">
          <span>HI THERE!</span>
          <span>{String(progress).padStart(3, '0')}%</span>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-white/15">
          <div
            className="h-full bg-white transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
