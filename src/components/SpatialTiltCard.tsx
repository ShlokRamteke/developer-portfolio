import React, { useRef } from 'react';

interface SpatialTiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTiltDeg?: number;
  disabled?: boolean;
  onCardHover?: () => void;
}

/**
 * Interactive 3D perspective card that tracks pointer position for subtle tilt
 * and specular sheen without causing layout shift.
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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e);
    if (disabled) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * maxTiltDeg * 2;
    const rotX = (0.5 - py) * maxTiltDeg * 2;

    el.style.setProperty('--pointer-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--pointer-y', `${(py * 100).toFixed(1)}%`);
    el.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseEnter?.(e);
    onCardHover?.();
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e);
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
