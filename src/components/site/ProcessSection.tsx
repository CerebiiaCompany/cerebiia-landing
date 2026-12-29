import { openContact } from "@/components/site/contactModalStore";
import { useI18n, type Lang } from "@/lib/i18n";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type TouchEvent } from "react";

/**
 * "Cómo trabajamos": recorrido interactivo de 4 fases en una sola pantalla.
 * Muestra las 4 etapas de forma prominente arriba, avanza automáticamente
 * mientras está en pantalla (con barra de progreso viva) y se pausa al pasar
 * el cursor o interactuar para que el usuario explore a su ritmo.
 */

type SceneProps = { play: boolean };

const AUTO_ADVANCE_MS = 6500;

type PhaseItem = {
  code: string;
  duration: Record<Lang, string>;
  title: Record<Lang, string>;
  short: Record<Lang, string>;
  text: Record<Lang, string>;
  points: Record<Lang, string[]>;
  result: Record<Lang, string>;
  scene: (p: SceneProps) => ReactNode;
};

const PHASES: PhaseItem[] = [
  {
    code: "01",
    duration: { es: "Semana 1", en: "Week 1", pt: "Semana 1", fr: "Semaine 1" },
    title: { es: "Descubrimiento", en: "Discovery", pt: "Descoberta", fr: "Découverte" },
    short: {
      es: "Alcance y prioridades",
      en: "Scope & priorities",
      pt: "Escopo e prioridades",
      fr: "Périmètre et priorités",
    },
    text: {
      es: "Entendemos su operación real, priorizamos los cuellos de botella y definimos el alcance mínimo viable sin sorpresas.",
      en: "We map your real operations, prioritize bottlenecks, and lock in a clear minimum viable scope with zero surprises.",
      pt: "Entendemos sua operação real, priorizamos gargalos e definimos o escopo mínimo viável sem surpresas.",
      fr: "Nous analysons vos opérations réelles, priorisons les blocages et définissons un périmètre clair sans surprises.",
    },
    points: {
      es: [
        "Mapeo de procesos y dolores actuales",
        "Priorización del alcance mínimo viable",
        "Estimación clara de tiempos e inversión",
      ],
      en: [
        "Workflow and bottleneck mapping",
        "Minimum viable scope prioritization",
        "Clear timeline and budget estimate",
      ],
      pt: [
        "Mapeamento de processos e gargalos atuais",
        "Priorização do escopo mínimo viável",
        "Estimativa clara de prazo e investimento",
      ],
      fr: [
        "Cartographie des processus et blocages",
        "Priorisation du périmètre minimum viable",
        "Estimation claire des délais et du budget",
      ],
    },
    result: {
      es: "El alcance del proyecto, por escrito",
      en: "Written project scope & roadmap",
      pt: "Escopo do projeto documentado",
      fr: "Périmètre du projet formalisé par écrit",
    },
    scene: SceneDiscovery,
  },
  {
    code: "02",
    duration: { es: "Semanas 2–3", en: "Weeks 2–3", pt: "Semanas 2–3", fr: "Semaines 2–3" },
    title: {
      es: "Diseño y arquitectura",
      en: "Design & architecture",
      pt: "Design e arquitetura",
      fr: "Design et architecture",
    },
    short: {
      es: "Prototipo y plan técnico",
      en: "Prototype & tech plan",
      pt: "Protótipo e plano técnico",
      fr: "Prototype et plan technique",
    },
    text: {
      es: "Construimos un prototipo navegable y ponemos las decisiones técnicas sobre la mesa antes de escribir código de producción.",
      en: "We build a clickable prototype and align on technical architecture before writing production code.",
      pt: "Criamos um protótipo navegável e validamos a arquitetura técnica antes de escrever código de produção.",
      fr: "Nous réalisons un prototype cliquable et validons l'architecture technique avant le développement.",
    },
    points: {
      es: [
        "Prototipo interactivo validado con su equipo",
        "Arquitectura, integraciones y modelo de datos",
        "Plan de entregas quincenales definido",
      ],
      en: [
        "Interactive prototype validated with your team",
        "Architecture, integrations, and data model",
        "Bi-weekly delivery plan locked in",
      ],
      pt: [
        "Protótipo interativo validado com sua equipe",
        "Arquitetura, integrações e modelo de dados",
        "Plano de entregas quinzenais definido",
      ],
      fr: [
        "Prototype interactif validé avec votre équipe",
        "Architecture, intégrations et modèle de données",
        "Planning de livraisons bimensuelles établi",
      ],
    },
    result: {
      es: "Un prototipo navegable para validar antes de construir",
      en: "A clickable prototype validated before coding",
      pt: "Um protótipo navegável validado antes de desenvolver",
      fr: "Un prototype cliquable validé avant de coder",
    },
    scene: SceneDesign,
  },
  {
    code: "03",
    duration: { es: "Cada 2 semanas", en: "Every 2 weeks", pt: "A cada 2 semanas", fr: "Toutes les 2 sem." },
    title: {
      es: "Construcción por sprints",
      en: "Sprint execution",
      pt: "Construção em sprints",
      fr: "Développement par sprints",
    },
    short: {
      es: "Demos quincenales",
      en: "Bi-weekly demos",
      pt: "Demos quinzenais",
      fr: "Démos bimensuelles",
    },
    text: {
      es: "Entregas quincenales funcionando sobre datos reales, con sesiones de demo y ajustes continuos junto a su equipo.",
      en: "Bi-weekly working releases running on real data, with live demos and continuous feedback alongside your team.",
      pt: "Entregas quinzenais funcionando com dados reais, com demos e ajustes contínuos junto à sua equipe.",
      fr: "Livraisons fonctionnelles toutes les deux semaines sur données réelles, avec démos et ajustements continus.",
    },
    points: {
      es: [
        "Entregas verificables cada dos semanas",
        "Pruebas sobre casos reales de su operación",
        "Ajustes sobre la marcha sin esperar al final",
      ],
      en: [
        "Verifiable releases every two weeks",
        "Testing against real operational scenarios",
        "Continuous adjustments without waiting until launch",
      ],
      pt: [
        "Entregas verificáveis a cada duas semanas",
        "Testes em casos reais da sua operação",
        "Ajustes contínuos sem esperar o final",
      ],
      fr: [
        "Livraisons vérifiables toutes les deux semaines",
        "Tests sur les cas réels de votre activité",
        "Ajustements continus sans attendre la mise en ligne",
      ],
    },
    result: {
      es: "Una demo funcional cada dos semanas",
      en: "A working demo every two weeks",
      pt: "Uma demo funcional a cada duas semanas",
      fr: "Une démo fonctionnelle toutes les deux semaines",
    },
    scene: SceneSprints,
  },
  {
    code: "04",
    duration: { es: "Continuo", en: "Ongoing", pt: "Contínuo", fr: "Continu" },
    title: { es: "Operación", en: "Operations", pt: "Operação", fr: "Exploitation" },
    short: {
      es: "Producción y evolución",
      en: "Production & growth",
      pt: "Produção e evolução",
      fr: "Production et évolution",
    },
    text: {
      es: "Despliegue controlado, capacitación a usuarios, monitoreo continuo y evolución planificada según crece su empresa.",
      en: "Controlled rollout, team onboarding, continuous monitoring, and planned iteration as your business scales.",
      pt: "Implantação controlada, treinamento da equipe, monitoramento contínuo e evolução planejada conforme seu negócio cresce.",
      fr: "Déploiement maîtrisé, formation des équipes, supervision continue et évolutions planifiées au rythme de votre croissance.",
    },
    points: {
      es: [
        "Salida a producción y capacitación del equipo",
        "Monitoreo, respaldos y acuerdos de respuesta",
        "Mejoras y nuevos módulos sobre su roadmap",
      ],
      en: [
        "Production launch and team training",
        "Monitoring, backups, and response SLAs",
        "New modules and roadmap enhancements",
      ],
      pt: [
        "Entrada em produção e treinamento da equipe",
        "Monitoramento, backups e acordos de resposta",
        "Melhorias e novos módulos no seu roadmap",
      ],
      fr: [
        "Mise en production et formation des utilisateurs",
        "Supervision, sauvegardes et engagements SLA",
        "Nouveaux modules et évolutions sur votre feuille de route",
      ],
    },
    result: {
      es: "Su sistema en producción, con soporte y mejoras",
      en: "Your system live in production, supported & evolving",
      pt: "Seu sistema em produção, com suporte e melhorias",
      fr: "Votre système en production, suivi et évolutif",
    },
    scene: SceneOperation,
  },
];

const N = PHASES.length;

export function ProcessSection() {
  const { t, pick } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.2 });
  const reduce = useReducedMotion();

  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hovering, setHovering] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const isAutoPlaying = inView && !hovering && !reduce;

  const goTo = (nextIndex: number) => {
    const wrapped = ((nextIndex % N) + N) % N;
    setDirection(nextIndex >= active ? 1 : -1);
    setActive(wrapped);
    setCycleKey((k) => k + 1);
  };

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0 && active < N - 1) goTo(active + 1);
    else if (dx > 0 && active > 0) goTo(active - 1);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % N);
      setCycleKey((k) => k + 1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [isAutoPlaying, active, cycleKey]);

  const nextPhase = PHASES[(active + 1) % N]!;

  return (
    <section ref={sectionRef} className="border-y border-border/70 bg-surface/65">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-5 sm:py-20 md:py-28">
        {/* Cabecera + controles */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
          <div className="flex items-start justify-between gap-3 sm:block">
            <div>
              <h2 className="display-wide text-[1.8rem] leading-[1.08] font-bold sm:text-4xl md:text-5xl">
                {t("Cómo trabajamos", "How we work", "Como trabalhamos", "Notre méthode")}
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground sm:mt-2.5 sm:text-lg">
                {t(
                  "Cuatro fases claras de principio a fin: usted ve avances reales cada dos semanas, no solo al final.",
                  "Four clear phases from start to launch: you see working progress every two weeks, not just at the end.",
                  "Quatro fases claras do início ao fim: você acompanha avanços reais a cada duas semanas, não apenas no final.",
                  "Quatre phases claires du début à la mise en ligne : vous voyez des avancées concrètes toutes les deux semaines.",
                )}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 sm:hidden">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                disabled={active === 0}
                aria-label={t("Fase anterior", "Previous phase", "Fase anterior", "Phase précédente")}
                className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-brand-cyan/60 disabled:opacity-35"
              >
                <ChevronLeft className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                disabled={active === N - 1}
                aria-label={t("Siguiente fase", "Next phase", "Próxima fase", "Phase suivante")}
                className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-brand-cyan/60 disabled:opacity-35"
              >
                <ChevronRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>

          <div className="hidden items-center gap-1.5 sm:flex sm:self-end">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label={t("Fase anterior", "Previous phase", "Fase anterior", "Phase précédente")}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:border-brand-cyan/60 hover:bg-secondary disabled:opacity-35"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === N - 1}
              aria-label={t("Siguiente fase", "Next phase", "Próxima fase", "Phase suivante")}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:border-brand-cyan/60 hover:bg-secondary disabled:opacity-35"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>

        <div
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {/* Selector compacto en 1 fila en móvil (4 cols) y tarjetas completas en sm/lg */}
          <ol
            className="mt-5 grid grid-cols-4 gap-1.5 sm:mt-8 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4"
            role="tablist"
            aria-label="Fases de trabajo"
          >
            {PHASES.map((phase, i) => {
              const isActive = i === active;
              const isDone = i < active;
              return (
                <li key={phase.code} className="min-w-0">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goTo(i)}
                    className={`group relative flex w-full flex-col items-center overflow-hidden rounded-xl border px-1.5 py-2.5 text-center transition-all duration-300 sm:items-start sm:rounded-2xl sm:p-4 sm:text-left ${
                      isActive
                        ? "border-brand-cyan/50 bg-card shadow-[0_12px_30px_-20px_rgb(15_23_42/0.16)] dark:shadow-[0_16px_36px_-22px_rgb(0_0_0/0.65)]"
                        : "border-border/80 bg-card/55 hover:border-border hover:bg-card"
                    }`}
                  >
                    <div className="flex w-full items-center justify-center gap-1.5 sm:justify-between sm:gap-2">
                      <span
                        className={`inline-flex size-6 items-center justify-center rounded-lg border text-[11px] font-bold tabular-nums transition-colors sm:size-7 sm:text-xs ${
                          isActive
                            ? "border-brand-cyan/50 bg-brand-cyan/10 text-brand-cyan"
                            : isDone
                              ? "border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan/80"
                              : "border-border bg-background/70 text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {phase.code}
                      </span>
                      <span className="hidden truncate text-[11px] font-medium text-muted-foreground sm:inline">
                        {pick(phase.duration)}
                      </span>
                    </div>

                    <span
                      className={`mt-1.5 block w-full truncate text-[11px] leading-tight font-semibold transition-colors sm:mt-3 sm:text-[15px] ${
                        isActive
                          ? "text-foreground"
                          : "text-foreground/75 group-hover:text-foreground"
                      }`}
                    >
                      {pick(phase.title)}
                    </span>
                    <span className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
                      {pick(phase.short)}
                    </span>

                    {/* Barra inferior de progreso vivo en la fase activa */}
                    <span
                      className="absolute inset-x-0 bottom-0 h-[2.5px] bg-border/50"
                      aria-hidden
                    >
                      {isActive ? (
                        isAutoPlaying ? (
                          <motion.span
                            key={`prog-${active}-${cycleKey}`}
                            className="signal-line-x block h-full origin-left"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                          />
                        ) : (
                          <span className="signal-line-x block h-full w-full" />
                        )
                      ) : isDone ? (
                        <span className="block h-full w-full bg-brand-cyan/45" />
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Panel unificado con transición direccional limpia y gesto swipe en móvil */}
          <div
            className="mt-3.5 overflow-hidden sm:mt-5"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={PHASES[active]!.code}
                custom={direction}
                initial={reduce ? false : { opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.28, ease: [0.2, 0.7, 0.1, 1] }}
              >
                <PhasePanel
                  index={active}
                  play
                  nextLabel={
                    active < N - 1
                      ? `${t("Siguiente", "Next", "Próxima", "Suivant")}: ${nextPhase.code} ${pick(nextPhase.title)}`
                      : null
                  }
                  onNext={() => goTo(active + 1)}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhasePanel({
  index,
  play,
  nextLabel,
  onNext,
}: {
  index: number;
  play: boolean;
  nextLabel: string | null;
  onNext: () => void;
}) {
  const { t, pick } = useI18n();
  const phase = PHASES[index]!;
  const Scene = phase.scene;

  return (
    <article className="cb-surface-card grid touch-pan-y overflow-hidden rounded-2xl sm:rounded-3xl lg:grid-cols-12">
      {/* Lado izquierdo: información estructurada y entregable */}
      <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-5 lg:p-10">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold sm:text-sm">
              <span className="text-brand-cyan tabular-nums">{phase.code}</span>
              <span className="text-border">/</span>
              <span className="text-muted-foreground">
                {t(
                  `Fase ${index + 1} de ${N}`,
                  `Phase ${index + 1} of ${N}`,
                  `Fase ${index + 1} de ${N}`,
                  `Phase ${index + 1} sur ${N}`,
                )}
              </span>
            </span>
            <span className="rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground sm:px-3 sm:text-xs">
              {pick(phase.duration)}
            </span>
          </div>

          <h3 className="display-wide mt-3 text-xl leading-[1.1] font-bold sm:mt-5 sm:text-3xl lg:text-[2.35rem]">
            {pick(phase.title)}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:mt-3.5 sm:text-base">
            {pick(phase.text)}
          </p>

          <ul className="mt-4 space-y-2 text-[13px] text-foreground/90 sm:mt-6 sm:space-y-2.5 sm:text-sm">
            {pick(phase.points).map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-cyan/15 text-brand-cyan sm:size-4.5">
                  <Check className="size-2.5 sm:size-3" strokeWidth={2.5} aria-hidden />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 space-y-3.5 sm:mt-8 sm:space-y-4">
          <div className="flex gap-3 rounded-xl border border-border/80 bg-secondary/40 p-3 sm:p-4">
            <span className="signal-line w-[3px] shrink-0 self-stretch rounded-full" aria-hidden />
            <div>
              <span className="block text-xs font-medium text-muted-foreground">
                {t(
                  "Al terminar esta fase",
                  "At the end of this phase",
                  "Ao final desta fase",
                  "À l'issue de cette phase",
                )}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-foreground">
                {pick(phase.result)}
              </span>
            </div>
          </div>

          {nextLabel ? (
            <button
              type="button"
              onClick={onNext}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-brand-cyan"
            >
              <span>{nextLabel}</span>
              <ArrowRight
                className="size-4 text-brand-cyan transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                openContact(
                  "agendar",
                  t(
                    "Iniciar fase de descubrimiento",
                    "Start discovery phase",
                    "Iniciar fase de descoberta",
                    "Démarrer la phase de découverte",
                  ),
                )
              }
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan transition-colors hover:text-foreground"
            >
              <span>
                {t(
                  "Empezar con la fase 1",
                  "Start with phase 1",
                  "Começar pela fase 1",
                  "Commencer par la phase 1",
                )}
              </span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden
              />
            </button>
          )}
        </div>
      </div>

      {/* Lado derecho: escenario SVG (oculto en móvil para mantener la sección compacta en 1 pantalla) */}
      <div
        className="relative hidden min-h-[14rem] items-center justify-center overflow-hidden border-t border-border bg-secondary/25 p-4 sm:flex sm:min-h-[21rem] sm:p-8 lg:col-span-7 lg:min-h-[26rem] lg:border-t-0 lg:border-l lg:p-10"
        aria-hidden
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(62% 62% at 50% 48%, color-mix(in oklab, var(--brand-blue) 12%, transparent), transparent 76%)",
          }}
        />
        <div className="relative z-[1] aspect-[4/3] w-full max-w-[30rem]">
          <Scene play={play} />
        </div>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------
 * Escenas ilustrativas de cada fase (no son capturas de producto).
 * Se dibujan de nuevo cada vez que su fase queda activa.
 * ------------------------------------------------------------- */

const EASE = [0.2, 0.7, 0.1, 1] as const;
const chip = { fill: "var(--color-background)", stroke: "var(--color-border)" };
const textStyle: CSSProperties = { fontStretch: "100%" };

function useGradient() {
  const id = useId().replace(/:/g, "");
  return {
    url: `url(#${id})`,
    def: (
      <defs>
        <linearGradient id={id} x1="20" y1="0" x2="380" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--brand-cyan)" />
          <stop offset="0.5" stopColor="var(--brand-blue)" />
          <stop offset="1" stopColor="var(--brand-magenta)" />
        </linearGradient>
      </defs>
    ),
  };
}

/** Vuelve a montar la escena (y repetir su animación) cada vez que se activa. */
function Stage({ play, children }: { play: boolean; children: ReactNode }) {
  const [visit, setVisit] = useState(0);
  useEffect(() => {
    if (play) setVisit((v) => v + 1);
  }, [play]);
  return (
    <svg key={visit} viewBox="0 0 400 300" className="h-full w-full overflow-visible" fill="none">
      {children}
    </svg>
  );
}

function Txt({
  x,
  y,
  children,
  size = 11.5,
  weight = 600,
  muted = false,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  weight?: number;
  muted?: boolean;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      textAnchor={anchor}
      fill={muted ? "var(--color-muted-foreground)" : "var(--color-foreground)"}
      fontFamily="var(--font-sans)"
      style={textStyle}
    >
      {children}
    </text>
  );
}

/** 1. Mapa de la operación: procesos que se conectan y el alcance que se elige. */
function SceneDiscovery({ play }: SceneProps) {
  const { t, pick } = useI18n();
  const g = useGradient();
  const rows = pick({
    es: [
      { y: 112, said: ["Los pedidos llegan", "por WhatsApp"], scope: "Pedidos en un solo lugar" },
      { y: 160, said: ["Aprobaciones lentas", "en hojas de cálculo"], scope: "Flujos automatizados" },
      { y: 208, said: ["No sabemos qué", "hay en bodega"], scope: "Inventario al día" },
    ],
    en: [
      { y: 112, said: ["Requests arrive", "via WhatsApp"], scope: "Centralized orders" },
      { y: 160, said: ["Manual approvals", "in spreadsheets"], scope: "Automated workflows" },
      { y: 208, said: ["No live visibility", "of stock levels"], scope: "Real-time inventory" },
    ],
    pt: [
      { y: 112, said: ["Os pedidos chegam", "pelo WhatsApp"], scope: "Pedidos centralizados" },
      { y: 160, said: ["Aprovações manuais", "em planilhas"], scope: "Fluxos automatizados" },
      { y: 208, said: ["Sem visão real", "do estoque"], scope: "Estoque em tempo real" },
    ],
    fr: [
      { y: 112, said: ["Les demandes arrivent", "par WhatsApp"], scope: "Commandes centralisées" },
      { y: 160, said: ["Validations manuelles", "sur tableurs"], scope: "Flux automatisés" },
      { y: 208, said: ["Aucune visibilité", "sur les stocks"], scope: "Stocks en temps réel" },
    ],
  });
  return (
    <Stage play={play}>
      {g.def}
      <Txt x={14} y={74} size={10.5} weight={500} muted>
        {t("Lo que nos cuenta", "What you share", "O que você relata", "Ce que vous partagez")}
      </Txt>

      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5, ease: EASE }}
      >
        <rect x="210" y="40" width="178" height="222" rx="14" {...chip} />
        <Txt x={226} y={66}>
          {t("Alcance del proyecto", "Project scope", "Escopo do projeto", "Périmètre du projet")}
        </Txt>
        <rect x="226" y="78" width="146" height="1" fill="var(--color-border)" />
      </motion.g>

      {rows.map((r, i) => (
        <g key={r.scope}>
          <motion.g
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.45, ease: EASE }}
          >
            <rect x="14" y={r.y - 21} width="150" height="42" rx="12" {...chip} />
            <path d={`M24 ${r.y + 20} l-4 8 l12 -7`} {...chip} />
            <rect x="21" y={r.y + 19} width="12" height="3" fill="var(--color-background)" />
            <Txt x={28} y={r.y - 3} size={10.5} weight={500}>
              {r.said[0]}
            </Txt>
            <Txt x={28} y={r.y + 11} size={10.5} weight={500}>
              {r.said[1]}
            </Txt>
          </motion.g>

          <motion.path
            d={`M164 ${r.y} H210`}
            stroke={g.url}
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.55 + i * 0.22, duration: 0.35 }}
          />

          <motion.g
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.22, duration: 0.4, ease: EASE }}
          >
            <circle cx="234" cy={r.y} r="8" fill="var(--brand-cyan)" opacity="0.16" />
            <path
              d={`M230.5 ${r.y} l2.5 2.5 l4.5 -5`}
              stroke="var(--brand-cyan)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Txt x={248} y={r.y + 4} size={10.5}>
              {r.scope}
            </Txt>
          </motion.g>
        </g>
      ))}

      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.55, duration: 0.45 }}
      >
        <rect x="226" y="232" width="146" height="18" rx="9" fill={g.url} opacity="0.16" />
        <Txt x={299} y={245} size={10} weight={600} anchor="middle">
          {t("Listo para la fase 2", "Ready for phase 2", "Pronto para a fase 2", "Prêt pour la phase 2")}
        </Txt>
      </motion.g>
    </Stage>
  );
}

/** 2. Prototipo a la izquierda, arquitectura a la derecha. */
function SceneDesign({ play }: SceneProps) {
  const { t } = useI18n();
  const g = useGradient();
  const blocks = [
    { label: t("App web", "Web app", "App web", "App web"), y: 40 },
    { label: "API", y: 118 },
    { label: t("Base de datos", "Database", "Banco de dados", "Base de données"), y: 196 },
  ];
  const wire = [
    { x: 36, y: 66, w: 90, h: 10 },
    { x: 36, y: 86, w: 168, h: 54 },
    { x: 36, y: 152, w: 78, h: 44 },
    { x: 126, y: 152, w: 78, h: 44 },
    { x: 36, y: 210, w: 168, h: 10 },
    { x: 36, y: 230, w: 120, h: 10 },
  ];
  return (
    <Stage play={play}>
      {g.def}
      <rect x="20" y="30" width="200" height="236" rx="12" {...chip} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={34 + i * 10} cy="44" r="3" fill="var(--color-border)" />
      ))}
      {wire.map((b, i) => (
        <motion.rect
          key={i}
          x={b.x}
          y={b.y}
          width={b.w}
          height={b.h}
          rx="5"
          fill={i === 1 ? "var(--brand-blue)" : "var(--color-secondary)"}
          fillOpacity={i === 1 ? 0.22 : 1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.08 + i * 0.07, duration: 0.4 }}
        />
      ))}
      <motion.path
        d="M0 0 L0 14 L4 10 L7 17 L9 16 L6 9 L11 9 Z"
        fill="var(--color-foreground)"
        stroke="var(--color-background)"
        strokeWidth="1"
        initial={{ x: 70, y: 250 }}
        animate={{ x: [70, 150, 160, 160], y: [250, 110, 170, 170] }}
        transition={{ duration: 2.2, delay: 0.6, times: [0, 0.5, 0.85, 1], ease: "easeInOut" }}
      />
      {["M321 96 V118", "M321 174 V196", "M220 146 H262"].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke={g.url}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.85 + i * 0.14, duration: 0.35 }}
        />
      ))}
      {blocks.map((b, i) => (
        <motion.g
          key={b.label}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.45 + i * 0.14, duration: 0.4, ease: EASE }}
        >
          <rect x="262" y={b.y} width="118" height="56" rx="12" {...chip} />
          <rect x="274" y={b.y + 14} width="6" height="28" rx="3" fill={g.url} />
          <Txt x={290} y={b.y + 32}>
            {b.label}
          </Txt>
        </motion.g>
      ))}
    </Stage>
  );
}

/** 3. Sprints de dos semanas: cada uno termina en una demo y el producto crece. */
function SceneSprints({ play }: SceneProps) {
  const { t, pick } = useI18n();
  const g = useGradient();
  const sprints = 6;
  const featureNames = pick({
    es: ["Usuarios", "Pedidos", "Inventario", "Reportes"],
    en: ["Users", "Orders", "Inventory", "Reports"],
    pt: ["Usuários", "Pedidos", "Estoque", "Relatórios"],
    fr: ["Utilisateurs", "Commandes", "Stocks", "Rapports"],
  });
  const widths = [120, 170, 205, 234];
  const features = featureNames.map((label, i) => ({ label, w: widths[i]! }));
  return (
    <Stage play={play}>
      {g.def}
      <Txt x={20} y={22} size={10.5} weight={500} muted>
        {t(
          "Cada marca: dos semanas de trabajo y una demo",
          "Each milestone: two weeks of work and a live demo",
          "Cada marco: duas semanas de trabalho e uma demo",
          "Chaque jalon : deux semaines de travail et une démo",
        )}
      </Txt>
      <rect x="20" y="40" width="360" height="4" rx="2" fill="var(--color-border)" />
      <motion.rect
        x="20"
        y="40"
        height="4"
        rx="2"
        fill={g.url}
        initial={{ width: 0 }}
        animate={{ width: 360 }}
        transition={{ duration: 2.1, ease: "linear", delay: 0.15 }}
      />
      {Array.from({ length: sprints }, (_, i) => {
        const cx = ((i + 1) * 360) / sprints + 20 - 30;
        return (
          <motion.g
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 + ((i + 0.6) * 2.1) / sprints, duration: 0.25 }}
          >
            <rect
              x={cx - 7}
              y={35}
              width="14"
              height="14"
              rx="3"
              transform={`rotate(45 ${cx} 42)`}
              fill="var(--color-background)"
              stroke="var(--brand-cyan)"
              strokeWidth="2"
            />
            <Txt x={cx} y={72} size={10} weight={500} muted anchor="middle">
              {t("Demo", "Demo", "Demo", "Démo")} {i + 1}
            </Txt>
          </motion.g>
        );
      })}

      <rect x="20" y="100" width="360" height="176" rx="14" {...chip} />
      <Txt x={38} y={128}>
        {t("Su sistema", "Your system", "Seu sistema", "Votre système")}
      </Txt>
      {features.map((f, i) => (
        <g key={f.label}>
          <Txt x={38} y={160 + i * 30} size={10.5} weight={500} muted>
            {f.label}
          </Txt>
          <rect
            x="128"
            y={151 + i * 30}
            width="234"
            height="12"
            rx="6"
            fill="var(--color-secondary)"
          />
          <motion.rect
            x="128"
            y={151 + i * 30}
            height="12"
            rx="6"
            fill={g.url}
            initial={{ width: 0 }}
            animate={{ width: f.w }}
            transition={{ delay: 0.5 + i * 0.4, duration: 0.75, ease: EASE }}
          />
        </g>
      ))}
    </Stage>
  );
}

/** 4. En producción: monitoreo en vivo y mejoras que siguen llegando. */
function SceneOperation({ play }: SceneProps) {
  const { t, pick } = useI18n();
  const g = useGradient();
  const updates = pick({
    es: ["Capacitación del equipo", "Nuevo reporte para gerencia", "Mejora en el inventario"],
    en: ["Team onboarding", "New executive report", "Inventory module upgrade"],
    pt: ["Treinamento da equipe", "Novo relatório gerencial", "Melhoria no estoque"],
    fr: ["Formation de l'équipe", "Nouveau rapport direction", "Amélioration des stocks"],
  });
  return (
    <Stage play={play}>
      {g.def}
      <rect x="20" y="24" width="360" height="118" rx="14" {...chip} />
      <circle cx="40" cy="46" r="5" fill="oklch(0.72 0.17 155)" />
      <circle cx="40" cy="46" r="5" fill="none" stroke="oklch(0.72 0.17 155)">
        <animate attributeName="r" values="5;11" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0" dur="1.8s" repeatCount="indefinite" />
      </circle>
      <Txt x={54} y={50}>
        {t("En producción", "In production", "Em produção", "En production")}
      </Txt>
      <Txt x={362} y={50} size={10.5} weight={500} muted anchor="end">
        {t("Monitoreo continuo", "24/7 monitoring", "Monitoramento contínuo", "Supervision continue")}
      </Txt>
      <motion.path
        d="M36 110 H110 L122 86 L136 130 L150 72 L164 118 L176 110 H250 L262 94 L274 122 L286 110 H364"
        stroke={g.url}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
      <Txt x={20} y={174} size={10.5} weight={500} muted>
        {t("Evolución del sistema", "System evolution", "Evolução do sistema", "Évolution du système")}
      </Txt>
      {updates.map((u, i) => (
        <motion.g
          key={u}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 + i * 0.3, duration: 0.4, ease: EASE }}
        >
          <rect x="20" y={186 + i * 36} width="360" height="28" rx="9" {...chip} />
          <circle cx="38" cy={200 + i * 36} r="7" fill="var(--brand-cyan)" opacity="0.18" />
          <path
            d={`M34.5 ${200 + i * 36} l2.5 2.5 l4.5 -5`}
            stroke="var(--brand-cyan)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Txt x={54} y={204 + i * 36} size={11}>
            {u}
          </Txt>
        </motion.g>
      ))}
    </Stage>
  );
}
