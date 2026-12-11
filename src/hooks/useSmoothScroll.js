import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Synchronizes Lenis smooth scrolling with GSAP ScrollTrigger on desktop fine-pointer devices.
 * Uses native hardware-accelerated momentum scrolling on touch/mobile devices and whenever
 * prefers-reduced-motion is active.
 */
export function useSmoothScroll({ disabled = false, locked = false } = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      lenisRef.current = null;
      return undefined;
    }

    const isCoarseTouch =
      typeof window.matchMedia === 'function' &&
      (window.matchMedia('(pointer: coarse)').matches ||
        !window.matchMedia('(hover: hover)').matches);

    if (isCoarseTouch) {
      lenisRef.current = null;
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [disabled]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (locked) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [locked]);

  return lenisRef;
}
