import React, { useEffect, useRef } from 'react';

interface SpatialTiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTiltDeg?: number;
  disabled?: boolean;
  onCardHover?: () => void;
}

/**
 * Interactive 3D perspective card that batches pointer tracking via requestAnimationFrame
 * for subtle tilt and specular sheen without causing layout thrash.
 */
export function SpatialTiltCard({
  children,
  className = '',
  maxTiltDeg = 5.5,
  disabled = false,
  onCardHover,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: SpatialTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const pointerPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (disabled && cardRef.current) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      cardRef.current.style.transform = '';
    }
  }, [disabled]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e);
    if (disabled) return;

    pointerPosRef.current = { x: e.clientX, y: e.clientY };
    if (rafRef.current) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = cardRef.current;
      const pt = pointerPosRef.current;
      if (!el || !pt || disabled) return;

      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (pt.x - rect.left) / rect.width;
      const py = (pt.y - rect.top) / rect.height;

      const rotY = (px - 0.5) * maxTiltDeg * 2;
      const rotX = (0.5 - py) * maxTiltDeg * 2;

      el.style.setProperty('--pointer-x', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--pointer-y', `${(py * 100).toFixed(1)}%`);
      el.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
    });
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseEnter?.(e);
    onCardHover?.();
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <div className="tilt-stage h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`tilt-card spatial-plate h-full ${className}`}
        {...rest}
      >
        {children}
      </div>
    </div>
  );
}
