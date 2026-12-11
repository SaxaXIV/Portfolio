import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const INTRO_SESSION_KEY = 'saxa_xiv_intro_seen';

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
    setTimeout(onComplete, 180);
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
    }, 50);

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
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#080808] px-6 py-8 transition-opacity duration-200 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between font-mono text-xs uppercase tracking-[0.22em] text-[#A0A0A0]">
        <span>SAXA XIV</span>
        <button
          type="button"
          onClick={handleSkip}
          className="rounded border border-[#303030] bg-[#111111] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#F5F5F5] transition hover:border-[#F5C400] hover:text-[#F5C400]"
        >
          Skip Intro
        </button>
      </div>

      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl border border-[#F5C400]/50 bg-[#111111]">
          <span className="font-display text-xl font-bold tracking-wider text-[#F5C400]">XIV</span>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#B89A55]">
          Joshua Kyle C. Dimayuga
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
          The <span className="font-serif font-normal italic text-[#F5C400]">Experience</span>{' '}
          Collection
        </h2>
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-2 flex items-center justify-between font-mono text-xs text-[#A0A0A0]">
          <span>INITIALIZING DECK // 14 CARDS</span>
          <span className="text-[#F5C400]">{String(progress).padStart(3, '0')}%</span>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-[#191919]">
          <div
            className="h-full bg-[#F5C400] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
