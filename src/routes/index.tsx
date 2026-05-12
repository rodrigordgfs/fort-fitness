import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Dumbbell, Clock, MapPin, Phone, Instagram, Heart, Flame, Trophy, ArrowRight, Activity, Users, ShowerHead, Music2, ClipboardCheck, Wifi, Mail, ExternalLink, Menu } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";
import logoImg from "@/assets/logo.png";
import { buildHomeHeadLinks, buildHomeHeadMeta } from "@/seo/site-config";
import { GymLocationMap } from "@/components/gym-location-map";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { HeroAnimatedStat } from "@/components/hero-animated-stat";
import { Magnetic } from "@/components/magnetic";
import { Reveal } from "@/components/reveal";
import { useAnchorSectionFlash } from "@/hooks/use-anchor-section-flash";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: buildHomeHeadMeta(heroImg, logoImg),
    links: buildHomeHeadLinks(heroImg),
  }),
  component: Home,
});

function LogoWordmark() {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <img
        src={logoImg}
        alt=""
        width={44}
        height={44}
        decoding="async"
        className="h-8 w-auto max-h-9 shrink-0 object-contain object-center sm:h-9"
        aria-hidden
      />
      <div className="font-display text-xl leading-none">
        FORT<span className="text-primary">.</span>FITNESS
      </div>
    </div>
  );
}

const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#estrutura", label: "Estrutura" },
  { href: "#horarios", label: "Horários" },
  { href: "#localizacao", label: "Localização" },
] as const;

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full border-b backdrop-blur-xl transition-[box-shadow,background-color,border-color] duration-300",
        scrolled
          ? "border-border/70 bg-background/93 shadow-[0_12px_40px_-16px_oklch(0_0_0/0.55)]"
          : "border-border/50 bg-background/80",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-6">
        <a href="#" className="min-w-0 shrink" aria-label="Fort Fitness Camaquã — início">
          <LogoWordmark />
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} className="text-muted-foreground transition hover:text-primary">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Magnetic strength={0.18} maxPx={10}>
            <a
              href="#localizacao"
              className="hidden items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-bold uppercase tracking-wide text-primary-foreground transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:inline-flex"
            >
              Matricule-se
            </a>
          </Magnetic>
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-md border border-border bg-card/60 text-foreground shadow-sm transition hover:border-primary/60 hover:bg-primary/10 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:hidden"
                aria-label="Abrir menu"
              >
                <Menu className="h-5 w-5" strokeWidth={2.25} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="z-100 flex h-full w-[min(100vw,20rem)] flex-col border-l border-primary/25 bg-background/95 p-0 backdrop-blur-xl sm:max-w-none [&>button]:top-5 [&>button]:right-5 [&>button]:flex [&>button]:h-10 [&>button]:w-10 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-md [&>button]:border [&>button]:border-border [&>button]:bg-card/80 [&>button]:p-0 [&>button]:text-muted-foreground [&>button]:opacity-100 [&>button]:hover:border-primary/50 [&>button]:hover:bg-primary/10 [&>button]:hover:text-primary"
            >
              <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.08]" aria-hidden />
              <div className="relative flex h-full flex-col pt-6">
                <div className="border-b border-border/80 px-6 pb-6 text-center">
                  <SheetClose asChild>
                    <a href="#" className="inline-flex justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background" aria-label="Fort Fitness Camaquã — início">
                      <LogoWordmark />
                    </a>
                  </SheetClose>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Camaquã · RS</p>
                </div>
                <nav className="flex flex-1 flex-col gap-1 px-4 py-6" aria-label="Menu principal">
                  {NAV_LINKS.map(({ href, label }) => (
                    <SheetClose key={href} asChild>
                      <a
                        href={href}
                        className="group flex items-center justify-center gap-2 rounded-lg border border-transparent px-4 py-3.5 font-display text-xl uppercase tracking-wide text-foreground transition hover:border-primary/35 hover:bg-primary/5 hover:text-primary"
                      >
                        {label}
                        <ArrowRight className="h-4 w-4 -translate-x-1 text-primary opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                      </a>
                    </SheetClose>
                  ))}
                </nav>
                <div className="relative mt-auto border-t border-border/80 p-6">
                  <SheetClose asChild>
                    <a
                      href="#localizacao"
                      className="flex w-full items-center justify-center gap-2 rounded-sm bg-primary py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-(--shadow-glow) transition hover:opacity-90"
                    >
                      Matricule-se <ArrowRight className="h-4 w-4" />
                    </a>
                  </SheetClose>
                  <p className="mt-4 text-center text-xs text-muted-foreground">Não é só estética — é autoestima e saúde.</p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layer = parallaxRef.current;
    const section = sectionRef.current;
    if (!layer || !section) return;

    const clear = () => {
      layer.style.removeProperty("transform");
      layer.style.removeProperty("will-change");
    };

    if (reduce.matches) {
      clear();
      return;
    }

    layer.style.willChange = "transform";
    let raf = 0;

    const tick = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) {
        clear();
        return;
      }
      const y = window.scrollY;
      const maxPx = 36;
      const shift = Math.max(-maxPx, Math.min(maxPx, y * 0.12));
      layer.style.transform = `translate3d(0, ${shift}px, 0)`;
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(tick);
    };

    const onReduceChange = () => {
      if (reduce.matches) {
        window.removeEventListener("scroll", onScroll);
        cancelAnimationFrame(raf);
        raf = 0;
        clear();
      } else {
        layer.style.willChange = "transform";
        window.addEventListener("scroll", onScroll, { passive: true });
        tick();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    tick();
    reduce.addEventListener("change", onReduceChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      reduce.removeEventListener("change", onReduceChange);
      cancelAnimationFrame(raf);
      clear();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Atleta treinando na Fort Fitness Camaquã"
          className="fort-hero-ken h-full w-full object-cover opacity-40"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent via-background/60 to-[oklch(0.13_0.01_142)]"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 py-20 text-center md:text-left">
        <div className="mx-auto max-w-3xl animate-slide-up md:mx-0">
          <div
            ref={parallaxRef}
            className="hero-parallax-layer"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary max-md:mx-auto">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" aria-hidden />
              Fort Fitness · Camaquã - RS
            </div>
            <h1 className="font-display text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
              Não é só sobre <span className="text-primary text-glow">estética</span>.
            </h1>
            <p className="mt-6 max-w-xl font-display text-2xl text-muted-foreground sm:text-3xl">
              É sobre <span className="text-foreground">autoestima</span> e <span className="text-foreground">saúde</span>.
            </p>
            <p className="mt-8 max-w-lg text-base text-muted-foreground sm:text-lg">
              Vem evoluir com a gente. Treinos pensados pra você superar limites, todos os dias.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
              <Magnetic strength={0.2} maxPx={11}>
                <a
                  href="#localizacao"
                  className="group inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-4 font-bold uppercase tracking-wider text-primary-foreground shadow-(--shadow-glow) transition duration-200 animate-pulse-glow hover:opacity-90 active:scale-[0.98]"
                >
                  Comece agora <ArrowRight className="h-4 w-4 transition duration-200 group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2} maxPx={11}>
                <a
                  href="#horarios"
                  className="inline-flex items-center gap-2 rounded-sm border border-border bg-background/50 px-7 py-4 font-bold uppercase tracking-wider text-foreground backdrop-blur transition duration-200 hover:border-primary hover:text-primary active:scale-[0.98]"
                >
                  Ver horários
                </a>
              </Magnetic>
            </div>

            <div className="mx-auto mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8 max-md:justify-items-center md:mx-0 md:justify-items-stretch">
              <Reveal delayMs={0}>
                <HeroAnimatedStat value="1500+" label="Alunos" />
              </Reveal>
              <Reveal delayMs={140}>
                <HeroAnimatedStat value="24/7" label="Suporte" />
              </Reveal>
              <Reveal delayMs={280}>
                <HeroAnimatedStat value="100%" label="Resultado" />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Sobre() {
  const items = [
    { icon: Heart, title: "Autoestima", desc: "Cuidar do corpo é cuidar da mente. Mais confiança em cada treino." },
    { icon: Flame, title: "Energia", desc: "Treinos intensos que liberam endorfina e te deixam pronto pro dia." },
    { icon: Trophy, title: "Resultado", desc: "Acompanhamento profissional pra você atingir suas metas de verdade." },
  ];
  return (
    <section id="sobre" className="relative border-t section-divider-glow py-24 section-bg-tint">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center md:mx-0 md:text-left">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">// Sobre nós</span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Mais que uma academia.<br/>Uma transformação.</h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delayMs={i * 145}>
            <div className="group relative overflow-hidden rounded-md border border-border bg-card p-8 text-center transition hover:border-primary md:text-left">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/0 blur-3xl transition group-hover:bg-primary/30" />
              <Icon className="mx-auto h-10 w-10 text-primary md:mx-0" strokeWidth={1.8} />
              <h3 className="mt-6 font-display text-2xl">{title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Horarios() {
  return HorariosImpl();
}

function EstruturaCard({ icon: Icon, title, desc }: { icon: React.ElementType; title: string; desc: string }) {
  return (
    <div className="group relative overflow-hidden rounded-md border border-border bg-card p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-(--shadow-glow) md:text-left">
      <div className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 transition duration-300 group-hover:from-primary/10 group-hover:to-transparent" />
      <div className="relative">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-sm bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground md:mx-0">
          <Icon className="h-6 w-6" strokeWidth={2} />
        </div>
        <h3 className="mt-5 font-display text-xl">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

function Estrutura() {
  const items = [
    { icon: Dumbbell, title: "Musculação Completa", desc: "Equipamentos modernos para todos os grupos musculares, do iniciante ao avançado." },
    { icon: Activity, title: "Treino Funcional", desc: "Área exclusiva para treinos funcionais de alta intensidade e condicionamento físico." },
    { icon: Clock, title: "Horários Flexíveis", desc: "Abrimos cedo e fechamos tarde para você treinar no seu melhor horário." },
    { icon: Users, title: "Profissionais Qualificados", desc: "Equipe de instrutores certificados para guiar sua evolução com segurança." },
    { icon: ShowerHead, title: "Vestiário Completo", desc: "Vestiários masculino e feminino com armários e chuveiros." },
    { icon: Music2, title: "Ambiente Motivador", desc: "Música, energia e uma comunidade que te empurra a superar seus limites." },
    { icon: ClipboardCheck, title: "Avaliação Física", desc: "Acompanhamento individualizado para medir e maximizar seus resultados." },
    { icon: Wifi, title: "Wi-Fi Gratuito", desc: "Conectado durante todo o treino para acompanhar suas métricas e músicas." },
  ];
  return (
    <section id="estrutura" className="relative border-t section-divider-glow py-24 section-bg-elevated">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center md:mx-0 md:text-left">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">// Estrutura</span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Tudo que você precisa<br/>para <span className="text-primary text-glow">evoluir</span>.</h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delayMs={i * 78}>
              <EstruturaCard {...it} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Minutos desde meia-noite a partir de trechos como "6h30" ou "13h00" */
function parseHorarioParte(s: string): number | null {
  const m = s.trim().match(/^(\d{1,2})h(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

/** Faixa no formato exibido na UI, ex.: "6h30 – 13h00" (travessão en ou hífen) */
function parseFaixaHorario(faixa: string): { start: number; end: number } | null {
  const parts = faixa.split(/\s*[–-]\s*/);
  if (parts.length !== 2) return null;
  const start = parseHorarioParte(parts[0]);
  const end = parseHorarioParte(parts[1]);
  if (start === null || end === null) return null;
  return { start, end };
}

function minutosAgoraRef(data: Date): number {
  return data.getHours() * 60 + data.getMinutes();
}

/** Verdadeiro se `data` cair em alguma faixa (limites inclusivos no minuto). */
function estaDentroDasFaixas(faixas: string[], data: Date): boolean {
  const now = minutosAgoraRef(data);
  for (const f of faixas) {
    const r = parseFaixaHorario(f);
    if (r && now >= r.start && now <= r.end) return true;
  }
  return false;
}

const HORARIOS_SEMANA: { short: string; jsDay: number; fechado?: boolean; faixas: string[] }[] = [
  { short: "SEG", jsDay: 1, faixas: ["6h30 – 13h00", "14h00 – 22h00"] },
  { short: "TER", jsDay: 2, faixas: ["6h30 – 13h00", "14h00 – 22h00"] },
  { short: "QUA", jsDay: 3, faixas: ["6h30 – 13h00", "14h00 – 22h00"] },
  { short: "QUI", jsDay: 4, faixas: ["6h30 – 13h00", "14h00 – 22h00"] },
  { short: "SEX", jsDay: 5, faixas: ["6h30 – 13h00", "14h00 – 22h00"] },
  { short: "SÁB", jsDay: 6, faixas: ["9h00 – 12h00", "13h00 – 16h00"] },
  { short: "DOM", jsDay: 0, fechado: true, faixas: [] },
];

function HorarioResumoCard({ relogioVerde, rotulo, horarios }: { relogioVerde: boolean; rotulo: string; horarios: string }) {
  return (
    <div className="flex flex-row items-center gap-3 rounded-xl border border-border/70 bg-[oklch(0.11_0_0)] p-4 text-left sm:gap-4 sm:p-5">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-muted/40">
        <Clock className={`h-5 w-5 ${relogioVerde ? "text-primary" : "text-foreground"}`} strokeWidth={2} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{rotulo}</div>
        <p className="mt-1 font-display text-[0.9375rem] font-semibold leading-snug tracking-wide text-foreground sm:text-lg">
          {horarios}
        </p>
      </div>
    </div>
  );
}

function HorarioLinhaSemana({
  short,
  fechado,
  faixas,
  hoje,
  dentroDoHorario,
}: {
  short: string;
  fechado?: boolean;
  faixas: string[];
  hoje: boolean;
  dentroDoHorario: boolean;
}) {
  const hojeAberto = hoje && !fechado;
  const hojeFechado = hoje && fechado;
  const hojeEmFuncionamento = hojeAberto && dentroDoHorario;
  const hojeForaDoHorario = hojeAberto && !dentroDoHorario;

  return (
    <div
      className={`grid max-sm:grid-cols-[minmax(0,2.75rem)_minmax(0,1fr)_auto] max-sm:items-stretch max-sm:gap-x-3 max-sm:gap-y-0 max-sm:rounded-xl max-sm:border max-sm:px-3.5 max-sm:py-3.5 max-sm:text-left sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:rounded-md sm:border sm:px-4 sm:py-3.5 sm:text-left ${
        hojeForaDoHorario
          ? "border-amber-400 bg-card shadow-[0_0_0_1px_rgb(250_204_21/0.9)]"
          : hojeEmFuncionamento
            ? "border-primary bg-card shadow-[0_0_0_1px_var(--color-primary)]"
            : "border-border bg-card"
      }`}
    >
      <div className="flex max-sm:min-h-0 max-sm:flex-col max-sm:items-start max-sm:justify-center max-sm:gap-1 sm:w-16 sm:shrink-0 sm:flex-col sm:gap-1">
        <span
          className={`font-display text-[0.8125rem] font-bold leading-none tracking-wide sm:text-base ${
            fechado && !hoje
              ? "text-muted-foreground/60"
              : hojeForaDoHorario
                ? "text-amber-400"
                : hojeEmFuncionamento
                  ? "text-primary"
                  : "text-muted-foreground"
          }`}
        >
          {short}
        </span>
        {hoje ? (
          <span
            className={`rounded px-1.5 py-0.5 text-center text-[10px] font-bold uppercase leading-none max-sm:mt-0.5 ${
              hojeEmFuncionamento
                ? "bg-primary text-primary-foreground"
                : "bg-amber-400 text-black"
            }`}
          >
            Hoje
          </span>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-2 sm:flex-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
        {fechado ? (
          <span className="max-sm:w-full max-sm:rounded-lg max-sm:border max-sm:border-border/60 max-sm:bg-muted/25 max-sm:px-3 max-sm:py-2.5 max-sm:text-center max-sm:text-sm text-muted-foreground sm:w-auto sm:rounded-lg sm:px-3 sm:py-1.5">
            Fechado
          </span>
        ) : (
          faixas.map((f) => (
            <span
              key={f}
              className={`max-sm:block max-sm:w-full max-sm:rounded-lg max-sm:px-3 max-sm:py-2.5 max-sm:text-center max-sm:text-[0.9375rem] max-sm:font-semibold max-sm:tabular-nums sm:inline-flex sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-sm sm:font-medium ${
                hojeForaDoHorario
                  ? "bg-amber-400/15 text-amber-300"
                  : hojeEmFuncionamento
                    ? "bg-primary/15 text-primary"
                    : "bg-black/45 text-foreground"
              }`}
            >
              {f}
            </span>
          ))
        )}
      </div>
      <span
        className={`h-2.5 w-2.5 shrink-0 self-center rounded-full sm:ml-auto sm:h-2 sm:w-2 ${
          fechado
            ? "bg-muted-foreground/50"
            : hojeForaDoHorario
              ? "bg-amber-400 shadow-[0_0_8px_rgb(250_204_21/0.65)]"
              : "bg-primary shadow-[0_0_8px_oklch(0.82_0.27_142/0.7)]"
        }`}
        aria-hidden
      />
    </div>
  );
}

function HorariosImpl() {
  const [diaCliente, setDiaCliente] = useState<number | null>(null);
  const [, setTickRelogio] = useState(0);

  useEffect(() => {
    setDiaCliente(new Date().getDay());
    const idMinuto = window.setInterval(() => setTickRelogio((n) => n + 1), 60_000);
    return () => window.clearInterval(idMinuto);
  }, []);

  const agora = new Date();

  return (
    <section id="horarios" className="relative overflow-hidden border-t section-divider-glow py-24 section-bg-deep">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 text-center lg:grid-cols-2 lg:gap-16 lg:items-start lg:text-left">
        <Reveal>
          <div className="mx-auto max-w-xl lg:mx-0">
            <div className="flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-10 shrink-0 bg-primary sm:w-12" aria-hidden />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-primary">Funcionamento</span>
            </div>
            <h2 className="mt-6 font-display text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
              Nossos <span className="text-primary text-glow">horários</span>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              Pensamos nos seus horários. De segunda a sexta, abrimos cedo e fechamos tarde para que você consiga encaixar o treino na sua rotina, seja
              antes ou depois do trabalho.
            </p>
            <div className="mx-auto mt-10 flex max-w-md flex-col gap-4 lg:mx-0">
              <HorarioResumoCard
                relogioVerde
                rotulo="Segunda a sexta"
                horarios="6h30 às 13h | 14h às 22h"
              />
              <HorarioResumoCard relogioVerde={false} rotulo="Sábado" horarios="9h às 12h | 13h às 16h" />
            </div>
          </div>
        </Reveal>
        <Reveal className="reveal-from-left mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none" delayMs={80}>
          <div className="flex flex-col gap-3 max-sm:rounded-2xl max-sm:border max-sm:border-border/60 max-sm:bg-card/40 max-sm:p-2">
            {HORARIOS_SEMANA.map((d, idx) => {
              const isToday = diaCliente !== null && diaCliente === d.jsDay;
              const dentro =
                !d.fechado && isToday && diaCliente !== null ? estaDentroDasFaixas(d.faixas, agora) : true;
              return (
                <div key={d.short} className="stagger-item" style={{ transitionDelay: `${idx * 105}ms` }}>
                  <HorarioLinhaSemana
                    short={d.short}
                    fechado={d.fechado}
                    faixas={d.faixas}
                    hoje={isToday}
                    dentroDoHorario={dentro}
                  />
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Localizacao() {
  return (
    <section id="localizacao" className="relative border-t section-divider-glow py-24 section-bg-warm">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 text-center lg:grid-cols-2 lg:items-center lg:text-left">
        <Reveal className="order-2 text-center lg:order-1 lg:text-left">
          <div className="mx-auto max-w-xl lg:mx-0">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">// Localização</span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">Te esperamos<br/>em Camaquã.</h2>
            <div className="mt-10 space-y-6">
              <InfoRow icon={MapPin} title="Endereço">
                Nero Veiga Pires - Viégas, 379<br />
                Bairro planejado Pires<br />
                Camaquã - RS
              </InfoRow>
              <InfoRow icon={Phone} title="Contato">
                Entre em contato e agende sua visita
              </InfoRow>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
              <Magnetic strength={0.2} maxPx={11}>
                <a
                  href="https://maps.google.com/?q=Nero+Veiga+Pires+379+Camaquã+RS"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-bold uppercase tracking-wider text-primary-foreground transition duration-200 hover:opacity-90 active:scale-[0.98]"
                >
                  <MapPin className="h-4 w-4" /> Como chegar
                </a>
              </Magnetic>
              <Magnetic strength={0.2} maxPx={11}>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-sm border border-border bg-card px-6 py-3 font-bold uppercase tracking-wider transition duration-200 hover:border-primary hover:text-primary active:scale-[0.98]"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
              </Magnetic>
            </div>
          </div>
        </Reveal>
        <Reveal className="reveal-from-left order-1 lg:order-2" delayMs={90}>
        <div className="relative aspect-4/5 overflow-hidden rounded-md border border-primary/25 bg-zinc-900 shadow-[0_0_48px_oklch(0.82_0.27_142/0.1)] lg:aspect-auto lg:h-[600px]">
          <GymLocationMap className="absolute inset-0 h-full min-h-0" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-background via-background/40 to-transparent" />
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 rounded-md border border-primary/30 bg-background/90 px-4 py-3 text-center backdrop-blur-sm sm:text-left">
            <div className="font-display text-sm uppercase tracking-wide text-primary sm:text-base">Bairro Pires · Camaquã</div>
            <p className="mt-1 text-xs text-muted-foreground">Toque no pin no mapa para abrir rotas no Google Maps.</p>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:text-left">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-sm bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div className="text-center sm:text-left">
        <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</div>
        <div className="mt-1 text-foreground">{children}</div>
      </div>
    </div>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden border-t section-divider-glow py-24 section-bg-cta">
      <div className="absolute inset-0 bg-grid opacity-[0.22]" />
      <Reveal className="relative mx-auto max-w-4xl px-6 text-center">
        <h2 className="font-display text-4xl leading-tight sm:text-6xl">
          Vem evoluir <span className="text-primary text-glow">com a gente.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
          Sua melhor versão começa com o primeiro treino. Te esperamos na Fort Fitness Camaquã.
        </p>
        <Magnetic strength={0.2} maxPx={12} className="mt-10 inline-flex justify-center">
          <a
            href="#localizacao"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-8 py-4 font-bold uppercase tracking-wider text-primary-foreground shadow-(--shadow-glow) transition duration-200 hover:opacity-90 active:scale-[0.98]"
          >
            Quero começar <ArrowRight className="h-4 w-4" />
          </a>
        </Magnetic>
      </Reveal>
    </section>
  );
}

function FooterColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-center font-display text-xs font-bold uppercase tracking-[0.28em] text-primary sm:text-left">{children}</h3>
  );
}

function FooterNavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group flex items-center justify-center gap-2 text-sm text-muted-foreground transition hover:text-foreground sm:justify-start"
    >
      <span className="h-px w-0 bg-primary transition-all group-hover:w-4 group-hover:opacity-100 opacity-0" />
      {children}
    </a>
  );
}

function FooterSocialButton({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-md border border-border bg-card/80 text-muted-foreground transition hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
    >
      {children}
    </a>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const mapsUrl = "https://maps.google.com/?q=Nero+Veiga+Pires+379+Camaquã+RS";

  return (
    <footer className="relative overflow-hidden border-t section-divider-glow bg-linear-to-b from-[oklch(0.14_0.025_142/0.72)] to-[oklch(0.11_0_0)]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.07]" />
      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8">
        <div className="grid gap-12 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-4">
            <a href="#" className="inline-flex max-sm:w-full max-sm:justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background" aria-label="Fort Fitness Camaquã — início">
              <LogoWordmark />
            </a>
            <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground sm:mx-0">
              Academia em Camaquã focada em resultados, saúde e autoestima. Musculação, funcional e equipe pronta para te acompanhar.
            </p>
            <Magnetic strength={0.18} maxPx={10} className="mt-6 max-sm:flex max-sm:w-full max-sm:justify-center">
              <a
                href="#localizacao"
                className="inline-flex max-sm:w-full max-sm:justify-center items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary transition hover:opacity-90"
              >
                Matricule-se <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
          </div>

          <div className="lg:col-span-2">
            <FooterColumnTitle>Navegar</FooterColumnTitle>
            <nav className="mt-5 flex flex-col items-center gap-3 sm:items-start" aria-label="Rodapé">
              <FooterNavLink href="#sobre">Sobre nós</FooterNavLink>
              <FooterNavLink href="#estrutura">Estrutura</FooterNavLink>
              <FooterNavLink href="#horarios">Horários</FooterNavLink>
              <FooterNavLink href="#localizacao">Localização</FooterNavLink>
            </nav>
          </div>

          <div className="lg:col-span-3">
            <FooterColumnTitle>Contato</FooterColumnTitle>
            <ul className="mx-auto mt-5 flex max-w-sm flex-col gap-4 text-sm text-muted-foreground sm:mx-0">
              <li className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  Nero Veiga Pires - Viégas, 379
                  <br />
                  Bairro Pires · Camaquã, RS
                </span>
              </li>
              <li className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Ligue ou envie mensagem para agendar sua visita.</span>
              </li>
              <li className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a href="mailto:contato@fortfitness.com.br" className="transition hover:text-primary">
                  contato@fortfitness.com.br
                </a>
              </li>
              <li>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-primary transition hover:underline underline-offset-4 sm:justify-start"
                >
                  Ver no mapa <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <FooterColumnTitle>Funcionamento</FooterColumnTitle>
            <div className="mx-auto mt-5 max-w-sm space-y-4 rounded-md border border-border/80 bg-background/40 p-4 sm:mx-0">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="text-sm">
                  <div className="font-medium text-foreground">Segunda a sexta</div>
                  <div className="mt-1 text-muted-foreground">6h30 – 13h · 14h – 22h</div>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 border-t border-border/60 pt-4 sm:flex-row sm:items-start">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <div className="text-sm">
                  <div className="font-medium text-foreground">Sábado</div>
                  <div className="mt-1 text-muted-foreground">9h – 12h · 13h – 16h</div>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">Domingo fechado.</div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-8 border-t border-border/70 pt-10 text-center md:flex-row md:items-center md:text-left">
          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Redes</span>
            <div className="flex gap-2">
              <FooterSocialButton href="#" label="Instagram da Fort Fitness">
                <Instagram className="h-5 w-5" />
              </FooterSocialButton>
            </div>
          </div>
          <p className="max-w-lg text-xs leading-relaxed text-muted-foreground">
            © {year} Fort Fitness Camaquã. Evolua com a gente — não é só estética, é <span className="text-foreground/90">autoestima</span> e{" "}
            <span className="text-foreground/90">saúde</span>.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 text-xs text-muted-foreground sm:flex-row">
          <span>Todos os direitos reservados.</span>
          <div className="flex flex-wrap justify-center gap-6 sm:justify-end">
            <a href="#" className="transition hover:text-primary">
              Política de privacidade
            </a>
            <a href="#" className="transition hover:text-primary">
              Termos de uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      const on = fine.matches && !reduceMotion.matches;
      setEnabled(on);
      document.body.style.cursor = on ? "none" : "";
      if (!on) setHasMoved(false);
    };

    sync();
    fine.addEventListener("change", sync);
    reduceMotion.addEventListener("change", sync);

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      if (!fine.matches || reduceMotion.matches) return;
      setHasMoved(true);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setPos({ x: e.clientX, y: e.clientY }));
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      fine.removeEventListener("change", sync);
      reduceMotion.removeEventListener("change", sync);
      window.removeEventListener("mousemove", onMove);
      document.body.style.cursor = "";
    };
  }, []);

  if (!enabled || !hasMoved) return null;

  return (
    <div
      className="pointer-events-none fixed z-9999"
      style={{ left: pos.x, top: pos.y, transform: "translate(-50%, -50%)" }}
      aria-hidden
    >
      <div className="relative flex h-9 w-9 items-center justify-center">
        <div
          className="absolute inset-0 rounded-full border border-primary/90"
          style={{ boxShadow: "0 0 28px oklch(0.82 0.27 142 / 0.4), inset 0 0 20px oklch(0.82 0.27 142 / 0.08)" }}
        />
        <div
          className="relative size-1.5 rounded-full bg-primary"
          style={{ boxShadow: "0 0 16px oklch(0.82 0.27 142 / 0.85)" }}
        />
      </div>
    </div>
  );
}

function Home() {
  useAnchorSectionFlash();

  return (
    <div className="dark min-h-screen bg-background bg-[radial-gradient(ellipse_100%_60%_at_50%_-30%,oklch(0.82_0.2_142/0.06),transparent_55%)] text-foreground">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100001 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
      >
        Ir para o conteúdo principal
      </a>
      <CustomCursor />
      <Nav />
      <main id="conteudo-principal" tabIndex={-1}>
        <Hero />
        <Sobre />
        <Estrutura />
        <Horarios />
        <Localizacao />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
