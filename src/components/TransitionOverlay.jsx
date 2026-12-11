import { useTransition } from '../context/TransitionContext';

export default function TransitionOverlay() {
  const { ripple, curtainLabel, curtainRef, labelRef, rippleRef } = useTransition();

  return (
    <>
      {/* Ambient radial click ripple over the page background canvas */}
      {ripple && (
        <div
          key={ripple.key}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
        >
          <span
            ref={rippleRef}
            className="absolute block h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: ripple.x,
              top: ripple.y,
              background:
                'radial-gradient(circle, var(--ink-primary) 0%, rgba(201,154,0,0.35) 35%, transparent 68%)',
            }}
          />
        </div>
      )}

      {/* Directional clip-path veil for route / section / case-study click transitions */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[110] hidden items-center justify-center bg-[#030303] text-[#FFFFFF]"
        style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      >
        <div ref={labelRef} className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60">
            ( {curtainLabel || 'SAXA XIV'} )
          </p>
        </div>
      </div>
    </>
  );
}
