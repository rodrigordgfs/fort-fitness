import { useCallback, useEffect, useRef, useState, type ReactElement } from "react";

import { cn } from "@/lib/utils";

type MagneticProps = {
  children: ReactElement;
  /** 0–1: quanto o alvo segue o cursor (ex.: 0.2) */
  strength?: number;
  /** Máximo de deslocamento em px */
  maxPx?: number;
  className?: string;
};

/**
 * Atrai ligeiramente o conteúdo em direção ao cursor. Só ativo com `pointer: fine` e viewport ≥ md.
 */
export function Magnetic({ children, strength = 0.22, maxPx = 12, className }: MagneticProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const sync = () => setActive(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const reset = useCallback(() => {
    const inner = innerRef.current;
    if (!inner) return;
    inner.style.transform = "translate3d(0,0,0)";
  }, []);

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (!active) return;
      const wrap = wrapRef.current;
      const inner = innerRef.current;
      if (!wrap || !inner) return;
      const r = wrap.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      let dx = (e.clientX - cx) * strength;
      let dy = (e.clientY - cy) * strength;
      const mag = Math.hypot(dx, dy);
      if (mag > maxPx && mag > 0) {
        dx = (dx / mag) * maxPx;
        dy = (dy / mag) * maxPx;
      }
      inner.style.transform = `translate3d(${dx}px,${dy}px,0)`;
    },
    [active, strength, maxPx],
  );

  return (
    <div
      ref={wrapRef}
      className={cn("relative inline-flex", className)}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <div ref={innerRef} className="inline-flex transition-transform duration-150 ease-out will-change-transform">
        {children}
      </div>
    </div>
  );
}
