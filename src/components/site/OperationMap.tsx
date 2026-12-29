import { useI18n, type Lang } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Factory,
  ShieldCheck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties, type TouchEvent } from "react";

/**
 * Núcleo interactivo de Cerebiia en el hero: el cerebro central conectado por
 * pistas de circuito a las cinco plataformas propias y al desarrollo a la
 * medida. Al pasar el cursor (o en recorrido suave automático) se ilumina la
 * pista correspondiente y la tarjeta inferior muestra una vista previa real
 * de la plataforma en producción.
 */

const W = 600;
const H = 430;

type Node = {
  id: string;
  label: Record<Lang, string>;
  detail: Record<Lang, string>;
  domain: string;
  previewText: Record<Lang, string>;
  image?: string;
  icon: LucideIcon;
  href: { to: "/"; hash: string } | { to: "/servicios" };
  x: number;
  y: number;
  d: string;
  side: "left" | "right";
};

const NODES: Node[] = [
  {
    id: "calidad",
    label: { es: "Calidad", en: "Quality", pt: "Qualidade", fr: "Qualité" },
    detail: { es: "Control de calidad", en: "Quality assurance", pt: "Controle de qualidade", fr: "Contrôle qualité" },
    domain: "calidad.cerebiia.com",
    previewText: {
      es: "Evaluación de agentes, alertas críticas y Pareto de defectos en tiempo real.",
      en: "Real-time agent evaluations, critical alerts, and defect Pareto analytics.",
      pt: "Avaliação de agentes, alertas críticos e Pareto de defeitos em tempo real.",
      fr: "Évaluation des agents, alertes critiques et Pareto des défauts en temps réel.",
    },
    image: "/products/calidad.webp",
    icon: ShieldCheck,
    href: { to: "/", hash: "producto-calidad" },
    x: 106,
    y: 78,
    d: "M240 186 H198 L106 78",
    side: "left",
  },
  {
    id: "operex",
    label: { es: "Operex", en: "Operex", pt: "Operex", fr: "Operex" },
    detail: { es: "Producción en planta", en: "Plant production", pt: "Produção fabril", fr: "Production industrielle" },
    domain: "operex.cerebiia.com",
    previewText: {
      es: "Trazabilidad QR en piso, OEE, mermas y liquidación al destajo en vivo.",
      en: "Shop-floor QR traceability, live OEE, scrap tracking, and piece-rate payroll.",
      pt: "Rastreabilidade QR no chão de fábrica, OEE, perdas e pagamento por produção.",
      fr: "Traçabilité QR en atelier, TRS en direct, suivi des pertes et paie à la pièce.",
    },
    image: "/products/operex.webp",
    icon: Factory,
    href: { to: "/", hash: "producto-operex" },
    x: 106,
    y: 215,
    d: "M232 215 H106",
    side: "left",
  },
  {
    id: "rh",
    label: { es: "Talento y RH", en: "Talent & HR", pt: "Talentos e RH", fr: "Talents et RH" },
    detail: { es: "Selección con IA", en: "AI recruiting", pt: "Recrutamento com IA", fr: "Recrutement IA" },
    domain: "recursos-humanos.cerebiia.com",
    previewText: {
      es: "Filtrado de hojas de vida con IA, test DISC integrado y gestión de vacantes.",
      en: "AI resume screening, built-in DISC assessment, and multi-channel hiring.",
      pt: "Triagem de currículos com IA, teste DISC integrado e gestão de vagas.",
      fr: "Tri des CV par IA, test DISC intégré et gestion des candidatures.",
    },
    image: "/products/rh.webp",
    icon: Users,
    href: { to: "/", hash: "producto-recursos-humanos" },
    x: 106,
    y: 352,
    d: "M240 244 H198 L106 352",
    side: "left",
  },
  {
    id: "zupa",
    label: { es: "ZÜPA", en: "ZÜPA", pt: "ZÜPA", fr: "ZÜPA" },
    detail: { es: "Adelantos de nómina", en: "Earned wage access", pt: "Adiantamento salarial", fr: "Avance sur salaire" },
    domain: "zupapp.co",
    previewText: {
      es: "Adelantos salariales 100 % digitales sin costo para la empresa.",
      en: "100% digital salary advances at zero cost to employers.",
      pt: "Adiantamentos salariais 100% digitais sem custo para a empresa.",
      fr: "Avances sur salaire 100 % numériques sans frais pour l'entreprise.",
    },
    image: "/products/zupa.webp",
    icon: Wallet,
    href: { to: "/", hash: "producto-zupa" },
    x: 494,
    y: 78,
    d: "M360 186 H402 L494 78",
    side: "right",
  },
  {
    id: "data",
    label: { es: "Data", en: "Data", pt: "Data", fr: "Data" },
    detail: { es: "Protección de datos", en: "Data privacy", pt: "Proteção de dados", fr: "Protection des données" },
    domain: "data.cerebiia.com.co",
    previewText: {
      es: "Consentimientos Ley 1581, solicitudes ARCO y evidencia auditable para la SIC.",
      en: "Data compliance, consent tracking, ARCO requests, and audit-ready evidence.",
      pt: "Consentimentos, solicitações de titulares e evidências auditáveis de conformidade.",
      fr: "Gestion des consentements, demandes de droits et preuves prêtes pour l'audit.",
    },
    image: "/products/data.webp",
    icon: Database,
    href: { to: "/", hash: "producto-data" },
    x: 494,
    y: 215,
    d: "M368 215 H494",
    side: "right",
  },
  {
    id: "medida",
    label: { es: "A la medida", en: "Custom built", pt: "Sob medida", fr: "Sur mesure" },
    detail: { es: "Su propio sistema", en: "Your own system", pt: "Seu próprio sistema", fr: "Votre propre système" },
    domain: "cerebiia.com/servicios",
    previewText: {
      es: "Plataformas internas, integraciones ERP y CRM, IA aplicada y apps móviles.",
      en: "Internal platforms, ERP & CRM integrations, applied AI, and mobile apps.",
      pt: "Plataformas internas, integrações ERP e CRM, IA aplicada e aplicativos móveis.",
      fr: "Plateformes internes, intégrations ERP et CRM, IA appliquée et applications mobiles.",
    },
    icon: Code2,
    href: { to: "/servicios" },
    x: 494,
    y: 352,
    d: "M360 244 H402 L494 352",
    side: "right",
  },
];

// Orden en que se encienden las pistas al cargar
const ORDER = [1, 4, 0, 3, 2, 5];
const TRACE_START = 460;
const TRACE_STEP = 85;
const TRACE_DURATION = 780;

function delayFor(index: number) {
  return TRACE_START + ORDER.indexOf(index) * TRACE_STEP;
}

export function OperationMap({ className = "" }: { className?: string }) {
  const { t, pick } = useI18n();
  const uid = useId().replace(/:/g, "");
  const gradientId = `signal-${uid}`;
  const glowId = `glow-${uid}`;
  const reduce = useReducedMotion();

  const [hovered, setHovered] = useState<number | null>(null);
  const [autoIndex, setAutoIndex] = useState(1); // Empieza destacando Operex
  const [containerHover, setContainerHover] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);

  const activeIndex = hovered ?? autoIndex;
  const activeNode = NODES[activeIndex]!;

  const selectIndex = (index: number) => {
    const wrapped = ((index % NODES.length) + NODES.length) % NODES.length;
    setHovered(wrapped);
    setAutoIndex(wrapped);
  };

  // Centra suavemente la pestaña activa dentro de la cinta horizontal móvil
  useEffect(() => {
    const container = stripRef.current;
    const pill = pillRefs.current[activeIndex];
    if (!container || !pill) return;
    const targetLeft = pill.offsetLeft - (container.clientWidth - pill.clientWidth) / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: reduce ? "auto" : "smooth" });
  }, [activeIndex, reduce]);

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    selectIndex(dx < 0 ? activeIndex + 1 : activeIndex - 1);
  };

  // Recorrido suave automático mientras el cursor no está interactuando
  useEffect(() => {
    if (reduce || containerHover || hovered !== null) return;
    const timer = window.setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % NODES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [reduce, containerHover, hovered]);

  return (
    <div
      onMouseEnter={() => setContainerHover(true)}
      onMouseLeave={() => {
        setContainerHover(false);
        setHovered(null);
      }}
      className={`cb-surface-card relative mx-auto w-full min-w-0 max-w-[620px] overflow-hidden bg-card/92 p-3 pt-0 backdrop-blur-xl sm:p-4 sm:pt-0 ${className}`}
    >
      <div className="signal-line-x -mx-3 mb-3 h-[2px] opacity-85 sm:-mx-4" aria-hidden />
      {/* Barra superior minimalista del centro de ecosistema */}
      <div className="mb-1 flex items-center justify-between border-b border-border/70 px-1 pb-2.5 text-xs">
        <span className="font-semibold tracking-wide text-foreground/85">
          {t("Ecosistema Cerebiia", "Cerebiia Ecosystem", "Ecossistema Cerebiia", "Écosystème Cerebiia")}
        </span>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1" aria-hidden>
            {NODES.map((n, i) => (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  setHovered(i);
                  setAutoIndex(i);
                }}
                aria-label={pick(n.label)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === i
                    ? "w-4 bg-brand-cyan"
                    : "w-1.5 bg-foreground/20 hover:bg-foreground/45"
                }`}
              />
            ))}
          </span>
          <span className="font-medium text-muted-foreground tabular-nums">
            {activeIndex + 1} / {NODES.length}
          </span>
        </div>
      </div>

      {/* Cinta horizontal compacta en móvil (< sm): una sola fila limpia para mostrar el producto al instante */}
      <nav
        className="mt-2.5 min-w-0 max-w-full sm:hidden"
        aria-label={t("Plataformas y capacidades de Cerebiia", "Cerebiia platforms and capabilities")}
      >
        <div
          ref={stripRef}
          className="flex w-full gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {NODES.map((node, i) => {
            const isActive = activeIndex === i;
            const Icon = node.icon;
            const accentColor =
              node.side === "left" ? "var(--brand-cyan)" : "var(--brand-magenta)";
            return (
              <button
                key={`mobile-${node.id}`}
                ref={(el) => {
                  pillRefs.current[i] = el;
                }}
                type="button"
                onClick={() => selectIndex(i)}
                aria-pressed={isActive}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "border-brand-cyan/60 bg-card text-foreground shadow-xs"
                    : "border-border/75 bg-secondary/45 text-muted-foreground"
                }`}
              >
                <Icon
                  className="size-3.5 shrink-0"
                  style={{ color: isActive ? accentColor : undefined }}
                  aria-hidden
                />
                <span className="whitespace-nowrap">{pick(node.label)}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Lienzo del circuito + cerebro (pantallas medianas y grandes) */}
      <nav
        className="relative hidden aspect-[600/410] w-full sm:block"
        aria-label={t("Plataformas y capacidades de Cerebiia", "Cerebiia platforms and capabilities")}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 size-full overflow-visible"
          fill="none"
          aria-hidden
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="90"
              y1="0"
              x2="510"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="var(--brand-cyan)" />
              <stop offset="0.5" stopColor="var(--brand-blue)" />
              <stop offset="1" stopColor="var(--brand-magenta)" />
            </linearGradient>
            <filter id={glowId} x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Anillos orbitales técnicos muy sutiles alrededor del núcleo */}
          <g className="origin-center motion-safe:animate-[spin_52s_linear_infinite]" style={{ transformBox: "fill-box" }}>
            <circle
              cx={W / 2}
              cy={H / 2}
              r="88"
              stroke="var(--color-border)"
              strokeWidth="1"
              strokeDasharray="4 8"
              opacity="0.7"
            />
          </g>
          <g className="origin-center motion-safe:animate-[spin_76s_linear_infinite_reverse]" style={{ transformBox: "fill-box" }}>
            <circle
              cx={W / 2}
              cy={H / 2}
              r="128"
              stroke="var(--color-border)"
              strokeWidth="1"
              strokeDasharray="1 10"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>

          {/* Pistas base */}
          {NODES.map((node) => (
            <path
              key={`base-${node.id}`}
              d={node.d}
              stroke="var(--color-border)"
              strokeWidth="1.25"
            />
          ))}

          {/* Pistas activas que se dibujan */}
          {NODES.map((node, i) => {
            const isActive = activeIndex === i;
            return (
              <path
                key={`trace-${node.id}`}
                id={`${uid}-p${i}`}
                d={node.d}
                pathLength={1}
                filter={isActive ? `url(#${glowId})` : undefined}
                className="cb-trace transition-[opacity,stroke-width] duration-300"
                style={
                  {
                    "--d": delayFor(i),
                    opacity: isActive ? 1 : 0.22,
                  } as CSSProperties
                }
                stroke={`url(#${gradientId})`}
                strokeWidth={isActive ? 3.5 : 1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          })}

          {/* Terminales en el borde del núcleo */}
          {NODES.map((node, i) => {
            const isActive = activeIndex === i;
            const startMatch = node.d.match(/^M(\d+)\s+(\d+)/);
            const sx = startMatch ? Number(startMatch[1]) : 300;
            const sy = startMatch ? Number(startMatch[2]) : 215;
            return (
              <circle
                key={`term-${node.id}`}
                cx={sx}
                cy={sy}
                r={isActive ? 4 : 2.5}
                fill={node.side === "left" ? "var(--brand-cyan)" : "var(--brand-magenta)"}
                className="transition-all duration-300"
                opacity={isActive ? 1 : 0.3}
              />
            );
          })}

          {/* Señal luminosa viajando por cada pista */}
          {NODES.map((node, i) => {
            const isActive = activeIndex === i;
            return (
              <circle
                key={`pulse-${node.id}`}
                r={isActive ? "4.6" : "3"}
                fill={node.side === "left" ? "var(--brand-cyan)" : "var(--brand-magenta)"}
                filter={`url(#${glowId})`}
                opacity="0"
                className="cb-pulse"
              >
                <animateMotion
                  dur={isActive ? "2.4s" : "4.2s"}
                  begin={`${(delayFor(i) + TRACE_DURATION + 300 + i * 280) / 1000}s`}
                  repeatCount="indefinite"
                  keyPoints="0;1;1"
                  keyTimes="0;0.45;1"
                  calcMode="linear"
                >
                  <mpath href={`#${uid}-p${i}`} />
                </animateMotion>
                <animate
                  attributeName="opacity"
                  values="0;1;1;0;0"
                  keyTimes="0;0.05;0.4;0.46;1"
                  dur={isActive ? "2.4s" : "4.2s"}
                  begin={`${(delayFor(i) + TRACE_DURATION + 300 + i * 280) / 1000}s`}
                  repeatCount="indefinite"
                />
              </circle>
            );
          })}
        </svg>

        {/* Marca central con halo reactivo al lado activo */}
        <div className="cb-mark w-[25%]" style={{ "--d": 220 } as CSSProperties}>
          <div
            className="cb-breathe absolute inset-[-28%] rounded-full blur-2xl transition-all duration-700"
            style={{
              background:
                activeNode.side === "left"
                  ? "radial-gradient(circle, color-mix(in oklab, var(--brand-cyan) 48%, transparent), transparent 72%)"
                  : "radial-gradient(circle, color-mix(in oklab, var(--brand-magenta) 45%, transparent), transparent 72%)",
            }}
            aria-hidden
          />
          <img
            src="/logo.png"
            alt=""
            className={`relative w-full drop-shadow-[0_12px_24px_color-mix(in_oklab,var(--brand-blue)_25%,transparent)] transition-transform duration-500 ease-out ${
              hovered !== null ? "scale-[1.06]" : "scale-100"
            }`}
            width={150}
            height={150}
          />
        </div>

        {/* 6 Nodos interactivos con íconos */}
        {NODES.map((node, i) => {
          const isActive = activeIndex === i;
          const Icon = node.icon;
          const accentColor =
            node.side === "left" ? "var(--brand-cyan)" : "var(--brand-magenta)";
          return (
            <div
              key={node.id}
              className="cb-node"
              style={
                {
                  left: `${(node.x / W) * 100}%`,
                  top: `${(node.y / H) * 100}%`,
                  "--d": delayFor(i) + TRACE_DURATION - 160,
                } as CSSProperties
              }
            >
              <Link
                {...node.href}
                onMouseEnter={() => {
                  setHovered(i);
                  setAutoIndex(i);
                }}
                onFocus={() => {
                  setHovered(i);
                  setAutoIndex(i);
                }}
                onBlur={() => setHovered(null)}
                className={`group flex items-center gap-2 whitespace-nowrap rounded-xl border px-2.5 py-1.5 backdrop-blur-md transition-all duration-300 sm:gap-2.5 sm:px-3.5 sm:py-2 ${
                  isActive
                    ? "-translate-y-0.5 border-brand-cyan/65 bg-card text-foreground shadow-[0_14px_30px_-14px_color-mix(in_oklab,var(--brand-cyan)_45%,transparent)]"
                    : "border-border/90 bg-card/85 text-foreground/80 shadow-[0_8px_20px_-14px_rgb(15_23_42/0.16)] hover:border-brand-cyan/40 hover:text-foreground dark:shadow-[0_10px_24px_-14px_rgb(0_0_0/0.55)]"
                }`}
              >
                <span
                  className="flex size-6 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 sm:size-7"
                  style={{
                    backgroundColor: isActive
                      ? `color-mix(in oklab, ${accentColor} 16%, transparent)`
                      : "var(--color-secondary)",
                    color: isActive ? accentColor : "var(--color-muted-foreground)",
                  }}
                  aria-hidden
                >
                  <Icon className="size-3.5" />
                </span>
                <span className="flex flex-col text-left leading-tight">
                  <span className="flex items-center gap-1 text-[11px] font-semibold sm:text-[13px]">
                    {pick(node.label)}
                    <ArrowUpRight
                      className={`hidden size-3 transition-all duration-200 sm:inline-block ${
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5 text-brand-cyan opacity-100"
                          : "opacity-0"
                      }`}
                      aria-hidden
                    />
                  </span>
                  <span className="hidden text-[11px] text-muted-foreground sm:block">
                    {pick(node.detail)}
                  </span>
                </span>
              </Link>
            </div>
          );
        })}
      </nav>

      {/* Vista previa viva de la plataforma activa (deslizable a los lados en móvil) */}
      <div
        className="cb-fade mt-3 sm:mt-2"
        style={{ "--d": 980 } as CSSProperties}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="touch-pan-y overflow-hidden rounded-2xl border border-border/80 bg-secondary/50 backdrop-blur-md">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={activeNode.id}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.2, 0.7, 0.1, 1] }}
              className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4"
            >
              {/* Miniatura real del producto o placa técnica (visible también en móvil) */}
              {activeNode.image ? (
                <div className="aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl border border-border bg-secondary sm:aspect-auto sm:h-16 sm:w-28">
                  <img
                    src={activeNode.image}
                    alt={pick(activeNode.label)}
                    className="size-full object-cover object-top"
                    decoding="async"
                  />
                </div>
              ) : (
                <div className="flex h-24 w-full shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/70 text-brand-cyan sm:h-16 sm:w-28">
                  <Code2 className="size-7 sm:size-6" aria-hidden />
                </div>
              )}

              <div className="flex items-center justify-between gap-3 sm:contents">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="truncate text-sm font-semibold text-foreground">
                      {pick(activeNode.label)}
                    </span>
                    <span className="truncate rounded-md bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground sm:text-[11px]">
                      {activeNode.domain}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                    {pick(activeNode.previewText)}
                  </p>
                </div>

                <Link
                  {...activeNode.href}
                  className="group inline-flex shrink-0 items-center gap-1 rounded-xl border border-border bg-background/80 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-brand-cyan/60 hover:text-brand-cyan"
                >
                  <span>{t("Ver", "View", "Ver", "Voir")}</span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
