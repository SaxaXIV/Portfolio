import { createContext, useCallback, useContext, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

const TransitionContext = createContext(null);

export function TransitionProvider({ children }) {
  const reducedMotion = useReducedMotion();
  const [ripple, setRipple] = useState(null);
  const [curtainLabel, setCurtainLabel] = useState('');
  const curtainRef = useRef(null);
  const labelRef = useRef(null);
  const rippleRef = useRef(null);
  const activeTimelineRef = useRef(null);

  const triggerBgPulse = useCallback(
    (clickEvent) => {
      if (reducedMotion || typeof window === 'undefined') return;
      const x = clickEvent?.clientX ?? window.innerWidth / 2;
      const y = clickEvent?.clientY ?? window.innerHeight / 2;

      setRipple({ x, y, key: Date.now() });

      requestAnimationFrame(() => {
        if (!rippleRef.current) return;
        gsap.fromTo(
          rippleRef.current,
          { scale: 0, opacity: 0.16 },
          {
            scale: 1,
            opacity: 0,
            duration: 0.72,
            ease: 'power2.out',
            onComplete: () => setRipple(null),
          }
        );
      });
    },
    [reducedMotion]
  );

  const triggerTransition = useCallback(
    ({ label = '', onMidpoint = null, clickEvent = null } = {}) => {
      if (clickEvent) {
        triggerBgPulse(clickEvent);
      }

      if (reducedMotion || !curtainRef.current) {
        onMidpoint?.();
        return;
      }

      if (activeTimelineRef.current) {
        activeTimelineRef.current.kill();
      }

      setCurtainLabel(label);

      const tl = gsap.timeline({
        onComplete: () => {
          activeTimelineRef.current = null;
          setCurtainLabel('');
        },
      });
      activeTimelineRef.current = tl;

      gsap.set(curtainRef.current, {
        display: 'flex',
        clipPath: 'inset(100% 0% 0% 0%)',
      });
      gsap.set(labelRef.current, { y: 18, opacity: 0 });

      tl.to(curtainRef.current, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.3,
        ease: 'power4.inOut',
      })
        .to(
          labelRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.22,
            ease: 'power3.out',
          },
          '-=0.14'
        )
        .add(() => {
          onMidpoint?.();
        })
        .to(labelRef.current, {
          y: -14,
          opacity: 0,
          duration: 0.18,
          ease: 'power2.in',
        })
        .to(curtainRef.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.36,
          ease: 'power4.inOut',
          onComplete: () => {
            if (curtainRef.current) {
              curtainRef.current.style.display = 'none';
            }
          },
        });
    },
    [reducedMotion, triggerBgPulse]
  );

  return (
    <TransitionContext.Provider
      value={{
        triggerTransition,
        triggerBgPulse,
        ripple,
        curtainLabel,
        curtainRef,
        labelRef,
        rippleRef,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}

export function useTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) {
    throw new Error('useTransition must be used within a TransitionProvider');
  }
  return ctx;
}
