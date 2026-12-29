import type { HTMLAttributes, PointerEvent, ReactNode } from "react";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  /** Radio del haz de luz en píxeles */
  spotlightSize?: number;
}

/**
 * Superficie interactiva con haz de luz radial que sigue al cursor usando
 * solo variables CSS (--mx, --my): cero re-renders de React y 60fps constantes.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightSize = 420,
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    onPointerMove?.(e);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      style={{ "--spot-size": `${spotlightSize}px` } as React.CSSProperties}
      className={`cb-spotlight group/spot relative ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
