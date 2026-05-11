import { useEffect, useRef, useState } from "react";

type HeroAnimatedStatProps = {
  value: string;
  label: string;
};

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function parseHeroStat(value: string): { kind: "count"; target: number; suffix: string } | { kind: "literal"; text: string } {
  const plus = value.match(/^(\d+)\+$/);
  if (plus) return { kind: "count", target: Number(plus[1]), suffix: "+" };
  const pct = value.match(/^(\d+)%$/);
  if (pct) return { kind: "count", target: Number(pct[1]), suffix: "%" };
  return { kind: "literal", text: value };
}

function CounterInner({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix: string;
  label: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const rafRef = useRef<number>(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      setN(target);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || startedRef.current) continue;
          startedRef.current = true;
          obs.disconnect();
          setN(0);
          const start = performance.now();
          const duration = Math.min(1600, 700 + target * 0.45);
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            setN(Math.round(target * easeOutCubic(t)));
            if (t < 1) rafRef.current = requestAnimationFrame(tick);
          };
          rafRef.current = requestAnimationFrame(tick);
          break;
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -12% 0px" },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [target]);

  const display = `${n}${suffix}`;

  return (
    <div ref={wrapRef} role="group" aria-label={`${label}: ${display}`} className="text-center md:text-left">
      <div className="font-display text-3xl text-primary tabular-nums tracking-tight" aria-hidden>
        {display}
      </div>
      <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground" aria-hidden>
        {label}
      </div>
    </div>
  );
}

function LiteralInner({ text, label }: { text: string; label: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (visible) return;
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -12% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);

  return (
    <div ref={wrapRef} role="group" aria-label={`${label}: ${text}`} className="text-center md:text-left">
      <div
        className="font-display text-3xl text-primary tabular-nums transition-[opacity,transform] duration-500 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translate3d(0,0,0)" : "translate3d(0,0.35rem,0)",
        }}
        aria-hidden
      >
        {text}
      </div>
      <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground" aria-hidden>
        {label}
      </div>
    </div>
  );
}

/** SSR + 1ª hidratação iguais ao Stat estático; depois do mount anima ao entrar na viewport. */
export function HeroAnimatedStat({ value, label }: HeroAnimatedStatProps) {
  const [client, setClient] = useState(false);

  useEffect(() => {
    setClient(true);
  }, []);

  if (!client) {
    return (
      <div role="group" aria-label={`${label}: ${value}`} className="text-center md:text-left">
        <div className="font-display text-3xl text-primary tabular-nums" aria-hidden>
          {value}
        </div>
        <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground" aria-hidden>
          {label}
        </div>
      </div>
    );
  }

  const parsed = parseHeroStat(value);
  if (parsed.kind === "literal") {
    return <LiteralInner text={parsed.text} label={label} />;
  }
  return <CounterInner target={parsed.target} suffix={parsed.suffix} label={label} />;
}
