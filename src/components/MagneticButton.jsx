import { useEffect, useRef, useState } from 'react';
import { useFinePointer, useReducedMotion } from '../hooks/useReducedMotion';

export default function MagneticButton({
  as: Component = 'button',
  children,
  className = '',
  strength = 0.24,
  ...props
}) {
  const ref = useRef(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const active = finePointer && !reducedMotion;

  useEffect(() => {
    if (!active) {
      setOffset({ x: 0, y: 0 });
    }
  }, [active]);

  const handleMouseMove = (e) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-10, Math.min(10, dx * strength)),
      y: Math.max(-8, Math.min(8, dy * strength)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        active
          ? {
              transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }
          : undefined
      }
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}
