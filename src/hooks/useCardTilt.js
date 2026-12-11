import { useCallback, useEffect, useRef } from 'react';

/**
 * Inertial 3D card tilt and pointer-tracking reflection hook.
 * Uses a demand-driven requestAnimationFrame lerp loop (runs only while hovering or settling)
 * and writes GPU-composited CSS custom properties directly to the DOM element with zero React re-renders.
 */
export function useCardTilt({
  enabled = true,
  maxTilt = 9,
  liftY = -10,
  scale = 1.02,
  damping = 0.14,
} = {}) {
  const elementRef = useRef(null);
  const rafRef = useRef(null);
  const rectRef = useRef(null);
  const hoveringRef = useRef(false);

  const stateRef = useRef({
    rx: 0,
    ry: 0,
    tx: 0,
    ty: 0,
    px: 50,
    py: 50,
    lift: 0,
    scale: 1,
    foilOpacity: 0,
    foilAngle: 122,
    targetRx: 0,
    targetRy: 0,
    targetTx: 0,
    targetTy: 0,
    targetPx: 50,
    targetPy: 50,
    targetLift: 0,
    targetScale: 1,
    targetFoilOpacity: 0,
    targetFoilAngle: 122,
  });

  const applyVars = useCallback((el, s) => {
    el.style.setProperty('--rx', `${s.rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${s.ry.toFixed(2)}deg`);
    el.style.setProperty('--tx', s.tx.toFixed(3));
    el.style.setProperty('--ty', s.ty.toFixed(3));
    el.style.setProperty('--px', `${s.px.toFixed(1)}%`);
    el.style.setProperty('--py', `${s.py.toFixed(1)}%`);
    el.style.setProperty('--lift', `${s.lift.toFixed(2)}px`);
    el.style.setProperty('--scale', s.scale.toFixed(4));
    el.style.setProperty('--foil-opacity', s.foilOpacity.toFixed(3));
    el.style.setProperty('--foil-angle', `${s.foilAngle.toFixed(1)}deg`);
  }, []);

  const resetInstant = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const s = stateRef.current;
    s.rx = 0;
    s.ry = 0;
    s.tx = 0;
    s.ty = 0;
    s.px = 50;
    s.py = 50;
    s.lift = 0;
    s.scale = 1;
    s.foilOpacity = 0;
    s.foilAngle = 122;
    s.targetRx = 0;
    s.targetRy = 0;
    s.targetTx = 0;
    s.targetTy = 0;
    s.targetPx = 50;
    s.targetPy = 50;
    s.targetLift = 0;
    s.targetScale = 1;
    s.targetFoilOpacity = 0;
    s.targetFoilAngle = 122;
    if (elementRef.current) {
      applyVars(elementRef.current, s);
    }
  }, [applyVars]);

  useEffect(() => {
    if (!enabled) {
      resetInstant();
    }
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [enabled, resetInstant]);

  const startLoop = useCallback(() => {
    if (rafRef.current) return;

    const tick = () => {
      const el = elementRef.current;
      if (!el) {
        rafRef.current = null;
        return;
      }

      const s = stateRef.current;
      s.rx += (s.targetRx - s.rx) * damping;
      s.ry += (s.targetRy - s.ry) * damping;
      s.tx += (s.targetTx - s.tx) * damping;
      s.ty += (s.targetTy - s.ty) * damping;
      s.px += (s.targetPx - s.px) * damping;
      s.py += (s.targetPy - s.py) * damping;
      s.lift += (s.targetLift - s.lift) * damping;
      s.scale += (s.targetScale - s.scale) * damping;
      s.foilOpacity += (s.targetFoilOpacity - s.foilOpacity) * damping;
      s.foilAngle += (s.targetFoilAngle - s.foilAngle) * damping;

      applyVars(el, s);

      const settled =
        !hoveringRef.current &&
        Math.abs(s.targetRx - s.rx) < 0.02 &&
        Math.abs(s.targetRy - s.ry) < 0.02 &&
        Math.abs(s.targetLift - s.lift) < 0.05 &&
        Math.abs(s.targetFoilOpacity - s.foilOpacity) < 0.008;

      if (settled) {
        s.rx = 0;
        s.ry = 0;
        s.tx = 0;
        s.ty = 0;
        s.lift = 0;
        s.scale = 1;
        s.foilOpacity = 0;
        applyVars(el, s);
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [applyVars, damping]);

  const onPointerEnter = useCallback(
    (e) => {
      if (!enabled || !elementRef.current) return;
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      hoveringRef.current = true;
      rectRef.current = elementRef.current.getBoundingClientRect();
      stateRef.current.targetLift = liftY;
      stateRef.current.targetScale = scale;
      stateRef.current.targetFoilOpacity = 1;
      startLoop();
    },
    [enabled, liftY, scale, startLoop]
  );

  const onPointerMove = useCallback(
    (e) => {
      if (!enabled || !elementRef.current) return;
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const rect = rectRef.current || elementRef.current.getBoundingClientRect();
      rectRef.current = rect;
      if (rect.width === 0 || rect.height === 0) return;

      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));

      const s = stateRef.current;
      s.targetRy = nx * maxTilt;
      s.targetRx = -ny * maxTilt;
      s.targetTx = nx;
      s.targetTy = ny;
      s.targetPx = (nx + 1) * 50;
      s.targetPy = (ny + 1) * 50;
      s.targetLift = liftY;
      s.targetScale = scale;
      s.targetFoilOpacity = 1;
      s.targetFoilAngle = 115 + nx * 28 + ny * 14;
      startLoop();
    },
    [enabled, liftY, maxTilt, scale, startLoop]
  );

  const onPointerLeave = useCallback(() => {
    hoveringRef.current = false;
    rectRef.current = null;
    const s = stateRef.current;
    s.targetRx = 0;
    s.targetRy = 0;
    s.targetTx = 0;
    s.targetTy = 0;
    s.targetPx = 50;
    s.targetPy = 50;
    s.targetLift = 0;
    s.targetScale = 1;
    s.targetFoilOpacity = 0;
    s.targetFoilAngle = 122;
    if (enabled) {
      startLoop();
    } else {
      resetInstant();
    }
  }, [enabled, resetInstant, startLoop]);

  return {
    elementRef,
    handlers: {
      onPointerEnter,
      onPointerMove,
      onPointerLeave,
    },
  };
}
