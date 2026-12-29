import { useI18n, type Lang } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * "Lo que construimos": al hacer scroll, una señal baja por la pista,
 * el servicio en vista se enciende y el panel fijo de la izquierda
 * ilustra ese servicio con el mismo lenguaje de pistas del hero.
 */

const SERVICES: { title: Record<Lang, string>; text: Record<Lang, string>; scene: (p: SceneProps) => ReactNode }[] = [
  {
    title: {
      es: "Software a la medida",
      en: "Custom software",
      pt: "Software sob medida",
      fr: "Logiciel sur mesure",
    },
    text: {
      es: "Plataformas internas que se ajustan a su operación real, no al revés: gestión, portales de clientes y flujos que ningún producto genérico resuelve.",
      en: "Internal platforms tailored to your real operations—not the other way around: portals, workflows, and tools no off-the-shelf product solves.",
      pt: "Plataformas internas adaptadas à sua operação real: gestão, portais de clientes e fluxos que nenhum produto genérico resolve.",
      fr: "Plateformes internes adaptées à vos opérations réelles : portails clients, gestion et flux qu'aucun outil standard ne couvre.",
    },
    scene: SceneCustom,
  },
  {
    title: {
      es: "Integraciones y APIs",
      en: "Integrations & APIs",
      pt: "Integrações e APIs",
      fr: "Intégrations et API",
    },
    text: {
      es: "ERP, CRM, pasarelas de pago y operadores logísticos hablando entre sí, sin copiar datos a mano.",
      en: "ERP, CRM, payment gateways, and logistics carriers talking to each other automatically—no more manual data entry.",
      pt: "ERP, CRM, meios de pagamento e transportadoras conversando entre si, sem trabalho manual.",
      fr: "ERP, CRM, paiements et transporteurs connectés automatiquement, sans saisie manuelle.",
    },
    scene: SceneIntegrations,
  },
  {
    title: { es: "IA aplicada", en: "Applied AI", pt: "IA aplicada", fr: "IA appliquée" },
    text: {
      es: "Asistentes internos, lectura automática de documentos y automatización de tareas repetitivas, con sus datos bajo su control.",
      en: "Internal assistants, automated document parsing, and repetitive task automation—with your data strictly under your control.",
      pt: "Assistentes internos, leitura automática de documentos e automação de tarefas repetitivas com seus dados sob seu controle.",
      fr: "Assistants internes, lecture automatique de documents et automatisation des tâches répétitives, avec vos données sous contrôle.",
    },
    scene: SceneAI,
  },
  {
    title: { es: "Apps móviles", en: "Mobile apps", pt: "Apps móveis", fr: "Applications mobiles" },
    text: {
      es: "iOS y Android para equipos en campo, fuerza comercial o clientes finales, con backend propio.",
      en: "iOS and Android apps for field teams, sales reps, or end customers, backed by a dedicated custom backend.",
      pt: "iOS e Android para equipes em campo, força comercial ou clientes finais, com backend próprio.",
      fr: "iOS et Android pour équipes terrain, forces de vente ou clients finaux, avec backend dédié.",
    },
    scene: SceneMobile,
  },
  {
    title: {
      es: "Datos y tableros",
      en: "Data & dashboards",
      pt: "Dados e painéis",
      fr: "Données et tableaux de bord",
    },
    text: {
      es: "Indicadores confiables que la gerencia consulta sin pedir reportes.",
      en: "Reliable executive KPIs leadership can inspect live without waiting for manual reports.",
      pt: "Indicadores confiáveis que a diretoria consulta ao vivo sem depender de planilhas.",
      fr: "Indicateurs fiables consultables en direct par la direction sans attendre de rapports manuels.",
    },
    scene: SceneData,
  },
  {
    title: {
      es: "Soporte y evolución",
      en: "Support & evolution",
      pt: "Suporte e evolução",
      fr: "Support et évolution",
    },
    text: {
      es: "Mantenimiento, monitoreo, seguridad y mejoras planificadas con acuerdos de servicio claros.",
      en: "Maintenance, monitoring, security, and planned roadmap iterations backed by clear SLAs.",
      pt: "Manutenção, monitoramento, segurança e melhorias planejadas com acordos de serviço claros.",
      fr: "Maintenance, supervision, sécurité et évolutions planifiées avec des SLA clairs.",
    },
    scene: SceneSupport,
  },
];

export function ServicesSection() {
  const { t, pick } = useI18n();
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 50%", "end 50%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  // Activo = el último servicio cuyo inicio ya cruzó la mitad de la pantalla.
  // Se mide en cada scroll, así funciona igual bajando que subiendo.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight * 0.52;
      let next = 0;
      itemRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= middle) next = i;
      });
      setActive(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Cada vez que un servicio se activa, su escena se vuelve a montar para
  // repetir su animación. Las demás capas conservan su estado mientras se
  // desvanecen, así nunca queda el panel vacío.
  const [visits, setVisits] = useState(() => SERVICES.map(() => 0));
  const stageRef = useRef<HTMLDivElement>(null);
  const stageSeen = useInView(stageRef, { once: true, amount: 0.35 });
  useEffect(() => {
    if (!stageSeen) return;
    setVisits((v) => v.map((n, i) => (i === active ? n + 1 : n)));
  }, [active, stageSeen]);

  const jumpToService = (index: number) => {
    setActive(index);
    setVisits((v) => v.map((n, i) => (i === index ? n + 1 : n)));
    const el = itemRefs.current[index];
    if (el && window.innerWidth >= 1024) {
      const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.38;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    }
  };

  const STAGE_GLOWS = [
    "radial-gradient(62% 62% at 50% 45%, color-mix(in oklab, var(--brand-cyan) 16%, transparent), transparent 75%)",
    "radial-gradient(62% 62% at 50% 45%, color-mix(in oklab, var(--brand-blue) 18%, transparent), transparent 75%)",
    "radial-gradient(62% 62% at 50% 45%, color-mix(in oklab, var(--brand-magenta) 16%, transparent), transparent 75%)",
    "radial-gradient(62% 62% at 50% 45%, color-mix(in oklab, var(--brand-cyan) 16%, transparent), transparent 75%)",
    "radial-gradient(62% 62% at 50% 45%, color-mix(in oklab, var(--brand-blue) 18%, transparent), transparent 75%)",
    "radial-gradient(62% 62% at 50% 45%, color-mix(in oklab, var(--brand-cyan) 15%, transparent), transparent 75%)",
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-5 sm:py-20 md:py-28">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-6">
        <h2
          data-reveal="mask"
          className="display-wide text-[1.9rem] leading-[1.08] font-bold sm:text-4xl md:text-5xl"
        >
          {t("Lo que construimos", "What we build", "O que construímos", "Ce que nous construisons")}
        </h2>
        <div data-reveal="up" style={{ "--d": 150 } as CSSProperties} className="lg:justify-self-end">
          <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t(
              "Un equipo, varias capacidades. Combinamos producto, ingeniería y datos según lo que su negocio necesita mover este trimestre.",
              "One team, multiple capabilities. We combine product, engineering, and data around what your business needs to ship this quarter.",
              "Uma equipe, várias capacidades. Combinamos produto, engenharia e dados conforme o que sua empresa precisa entregar neste trimestre.",
              "Une équipe, plusieurs expertises. Nous combinons produit, ingénierie et données selon vos priorités du trimestre.",
            )}
          </p>
          <Link
            to="/servicios"
            className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-brand-cyan decoration-2 underline-offset-[6px] hover:decoration-brand-magenta"
          >
            <span>
              {t(
                "Ver el detalle de cada servicio",
                "Explore all services",
                "Ver detalhes de cada serviço",
                "Découvrir tous les services",
              )}
            </span>
            <ArrowRight
              className="size-3.5 text-brand-cyan transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      </div>

      {/* Experiencia optimizada para móvil y tablet (< lg): selector táctil sin saltos de scroll */}
      <div className="mt-8 space-y-4 lg:hidden">
        <div
          className="grid grid-cols-2 gap-2"
          role="tablist"
          aria-label={t("Servicios", "Services", "Serviços", "Services")}
        >
          {SERVICES.map((service, i) => {
            const on = i === active;
            return (
              <button
                key={`mob-${service.title.es}`}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => jumpToService(i)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition-all ${
                  on
                    ? "border-brand-cyan/55 bg-card text-foreground shadow-xs"
                    : "border-border/80 bg-card/55 text-muted-foreground"
                }`}
              >
                <span
                  className={`font-mono text-[11px] font-bold tabular-nums ${
                    on ? "text-brand-cyan" : "text-muted-foreground/70"
                  }`}
                >
                  0{i + 1}
                </span>
                <span className="truncate text-xs font-semibold">{pick(service.title)}</span>
              </button>
            );
          })}
        </div>

        <div className="cb-surface-card overflow-hidden rounded-2xl">
          <div className="dark relative aspect-[16/10] max-h-56 w-full overflow-hidden bg-background p-4 text-foreground">
            <div className="signal-line-x absolute inset-x-0 top-0 z-10 h-[2px] opacity-85" aria-hidden />
            <div
              className="absolute inset-0 transition-all duration-500"
              style={{ background: STAGE_GLOWS[active] }}
              aria-hidden
            />
            {SERVICES[active] ? (
              <div className="relative flex h-full w-full items-center justify-center">
                {(() => {
                  const ActiveScene = SERVICES[active]!.scene;
                  return <ActiveScene key={`m-${active}-${visits[active]}`} animate={!reduce} />;
                })()}
              </div>
            ) : null}
          </div>
          <div className="p-5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono font-bold text-brand-cyan tabular-nums">
                0{active + 1} / 0{SERVICES.length}
              </span>
            </div>
            <h3 className="display-wide mt-1.5 text-xl font-bold text-foreground">
              {SERVICES[active] ? pick(SERVICES[active]!.title) : ""}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {SERVICES[active] ? pick(SERVICES[active]!.text) : ""}
            </p>
          </div>
        </div>
      </div>

      {/* --h: alto del escenario; se centra en la pantalla mientras está fijo (solo escritorio) */}
      <div
        className="mt-4 hidden lg:grid lg:grid-cols-[1fr_1fr] lg:gap-20"
        style={{ "--h": "min(28rem, calc(100vh - 9rem))" } as CSSProperties}
      >
        {/* Escenario fijo (consola de ingeniería de alto contraste) */}
        <div className="hidden lg:sticky lg:top-[calc(50vh_-_var(--h)/2_+_2rem)] lg:block lg:self-start">
          <div
            ref={stageRef}
            data-reveal="wipe"
            className="dark relative h-[var(--h)] overflow-hidden rounded-3xl border border-white/12 bg-background text-foreground shadow-[0_28px_70px_-30px_oklch(0.14_0.06_275/0.55)]"
          >
            <div className="signal-line-x absolute inset-x-0 top-0 z-10 h-[2px] opacity-85" aria-hidden />
            <div
              className="absolute inset-0 transition-all duration-700"
              style={{ background: STAGE_GLOWS[active] }}
              aria-hidden
            />
            {SERVICES.map((service, i) => {
              const on = i === active;
              const Scene = service.scene;
              return (
                <div
                  key={service.title.es}
                  aria-hidden={!on}
                  className={`absolute inset-x-0 top-0 bottom-14 flex items-center justify-center px-8 pt-8 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                    on ? "scale-100 opacity-100" : "pointer-events-none scale-[0.96] opacity-0"
                  }`}
                >
                  <Scene key={visits[i]} animate={!reduce && on} />
                </div>
              );
            })}
            <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between gap-4 border-t border-border/60 pt-3 text-sm">
              <span className="font-semibold">
                {SERVICES[active] ? pick(SERVICES[active].title) : ""}
              </span>
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label={t("Servicios", "Services", "Serviços", "Services")}
                >
                  {SERVICES.map((s, i) => (
                    <button
                      key={s.title.es}
                      type="button"
                      role="tab"
                      aria-selected={i === active}
                      aria-label={pick(s.title)}
                      onClick={() => jumpToService(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === active
                          ? "w-6 bg-brand-cyan"
                          : "w-1.5 bg-foreground/20 hover:bg-foreground/45"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground tabular-nums">
                  0{active + 1} / 0{SERVICES.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Lista con pista de señal. El relleno arriba y abajo deja que el
            primer y el último servicio pasen por el centro de la pantalla. */}
        <div className="lg:py-[calc(var(--h)/2_-_1rem)]">
          <ol ref={listRef} className="relative">
            <span className="absolute top-3 bottom-3 left-[7px] w-px bg-border" aria-hidden />
            <motion.span
              className="signal-line absolute top-3 bottom-3 left-[6px] w-[3px] origin-top rounded-full"
              style={{ scaleY: reduce ? 1 : fill }}
              aria-hidden
            />
            {SERVICES.map((service, i) => {
              const on = i === active;
              const Scene = service.scene;
              return (
                <li
                  key={service.title.es}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  onClick={() => jumpToService(i)}
                  className={`relative cursor-pointer pb-12 pl-11 transition-opacity duration-500 last:pb-0 sm:pl-12 lg:pb-28 lg:opacity-35 hover:lg:opacity-75 ${
                    on ? "lg:!opacity-100" : ""
                  }`}
                >
                  <span
                    className={`absolute top-[0.55rem] left-0 size-[15px] rounded-full border-2 transition-all duration-500 ${
                      on
                        ? "scale-125 border-transparent bg-brand-cyan shadow-[0_0_0_6px_color-mix(in_oklab,var(--brand-cyan)_22%,transparent)]"
                        : "border-brand-cyan/70 bg-background"
                    }`}
                    aria-hidden
                  />
                  <span className="text-xs font-semibold tracking-wider text-brand-cyan/90 tabular-nums">
                    0{i + 1}
                  </span>
                  <h3 className="display-wide mt-1 text-2xl leading-tight font-bold md:text-[2rem]">
                    {pick(service.title)}
                  </h3>
                  <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">
                    {pick(service.text)}
                  </p>

                  {/* Escena ilustrativa en móvil y tablet para el servicio activo */}
                  {on ? (
                    <div
                      className="dark relative mt-5 aspect-[4/3] max-h-60 w-full overflow-hidden rounded-2xl border border-white/12 bg-background p-4 text-foreground shadow-lg lg:hidden"
                      aria-hidden
                    >
                      <div className="relative h-full w-full">
                        <Scene key={`m-${visits[i]}`} animate={!reduce} />
                      </div>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
 * Escenas ilustrativas (no son capturas de producto)
 * ------------------------------------------------------------- */

type SceneProps = { animate: boolean };

function useGradient() {
  const id = useId().replace(/:/g, "");
  const def = (
    <defs>
      <linearGradient id={id} x1="30" y1="0" x2="370" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="var(--brand-cyan)" />
        <stop offset="0.5" stopColor="var(--brand-blue)" />
        <stop offset="1" stopColor="var(--brand-magenta)" />
      </linearGradient>
    </defs>
  );
  return { url: `url(#${id})`, def };
}

function Stage({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full overflow-visible" fill="none">
      {children}
    </svg>
  );
}

const chip = {
  fill: "var(--color-background)",
  stroke: "var(--color-border)",
};

function Label({ x, y, children, anchor = "middle" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize="11.5" fontWeight="600" fill="var(--color-foreground)" fontFamily="var(--font-sans)" style={{ fontStretch: "100%" }}>
      {children}
    </text>
  );
}

function SceneCustom({ animate }: SceneProps) {
  const { pick } = useI18n();
  const modules = pick({
    es: ["Operación", "Inventario", "Clientes", "Flujos", "Usuarios", "Reportes"],
    en: ["Operations", "Inventory", "Clients", "Workflows", "Users", "Reports"],
    pt: ["Operação", "Estoque", "Clientes", "Fluxos", "Usuários", "Relatórios"],
    fr: ["Opérations", "Stocks", "Clients", "Flux", "Utilisateurs", "Rapports"],
  });
  return (
    <Stage>
      {modules.map((name, i) => {
        const x = 40 + (i % 3) * 112;
        const y = 50 + Math.floor(i / 3) * 96;
        return (
          <motion.g
            key={name}
            initial={animate ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i, duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
          >
            <rect x={x} y={y} width="96" height="76" rx="12" {...chip} />
            <rect x={x + 12} y={y + 12} width="20" height="20" rx="6" fill={i % 2 ? "var(--brand-magenta)" : "var(--brand-cyan)"} opacity="0.85" />
            <Label x={x + 12} y={y + 50} anchor="start">
              {name}
            </Label>
            <rect x={x + 12} y={y + 59} width="44" height="4" rx="2" fill="var(--color-border)" />
          </motion.g>
        );
      })}
      <motion.rect
        x="34"
        y="44"
        width="332"
        height="180"
        rx="18"
        stroke="var(--brand-cyan)"
        strokeDasharray="6 6"
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 0.6 }}
      />
    </Stage>
  );
}

function SceneIntegrations({ animate }: SceneProps) {
  const { t } = useI18n();
  const g = useGradient();
  const nodes = [
    { label: "ERP", x: 80, y: 70, d: "M200 130 L150 130 L90 70" },
    { label: "CRM", x: 320, y: 70, d: "M200 130 L250 130 L310 70" },
    {
      label: t("Pagos en línea", "Payments", "Pagamentos", "Paiements"),
      x: 80,
      y: 210,
      d: "M200 150 L150 150 L90 210",
    },
    {
      label: t("Logística", "Logistics", "Logística", "Logistique"),
      x: 320,
      y: 210,
      d: "M200 150 L250 150 L310 210",
    },
  ];
  const ids = useId().replace(/:/g, "");
  return (
    <Stage>
      {g.def}
      {nodes.map((n, i) => (
        <g key={n.label}>
          <path id={`${ids}-${i}`} d={n.d} stroke="var(--color-border)" strokeWidth="1.5" />
          <motion.path
            d={n.d}
            stroke={g.url}
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={animate ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.1 * i, duration: 0.7 }}
          />
          {animate && (
            <circle r="4" fill="var(--brand-cyan)" opacity="0">
              <set attributeName="opacity" to="1" begin={`${0.8 + i * 0.4}s`} />
              <animateMotion dur="2.4s" begin={`${0.8 + i * 0.4}s`} repeatCount="indefinite">
                <mpath href={`#${ids}-${i}`} />
              </animateMotion>
            </circle>
          )}
          <rect x={n.x - 62} y={n.y - 16} width="124" height="32" rx="10" {...chip} />
          <Label x={n.x} y={n.y + 4}>
            {n.label}
          </Label>
        </g>
      ))}
      <rect x="170" y="110" width="60" height="60" rx="16" {...chip} />
      <image href="/logo.png" x="178" y="118" width="44" height="44" />
    </Stage>
  );
}

function SceneAI({ animate }: SceneProps) {
  const { t } = useI18n();
  const g = useGradient();
  const fields = [
    { k: t("Proveedor", "Vendor", "Fornecedor", "Fournisseur"), v: "Insumos del Norte" },
    { k: t("Referencia", "Reference", "Referência", "Référence"), v: "OP-2027-048" },
    { k: t("Estado", "Status", "Status", "Statut"), v: t("Validado", "Verified", "Validado", "Validé") },
    { k: t("Fecha", "Date", "Data", "Date"), v: "15 ene 2027" },
  ];
  return (
    <Stage>
      {g.def}
      {/* Documento */}
      <rect x="30" y="40" width="130" height="190" rx="10" {...chip} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x="46" y={62 + i * 18} width={i % 3 === 2 ? 70 : 98} height="6" rx="3" fill="var(--color-border)" />
      ))}
      <motion.rect
        x="30"
        width="130"
        height="3"
        fill="var(--brand-cyan)"
        initial={{ y: 44 }}
        animate={animate ? { y: [44, 222, 44] } : { y: 130 }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        opacity="0.9"
      />
      <motion.path
        d="M168 135 H214"
        stroke={g.url}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={animate ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5 }}
      />
      {/* Campos extraídos */}
      {fields.map((f, i) => (
        <motion.g
          key={f.k}
          initial={animate ? { opacity: 0, x: -10 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 + i * 0.18, duration: 0.4 }}
        >
          <rect x="222" y={66 + i * 44} width="150" height="36" rx="9" {...chip} />
          <text x="234" y={80 + i * 44} fontSize="9.5" fill="var(--color-muted-foreground)" fontFamily="var(--font-sans)" style={{ fontStretch: "100%" }}>
            {f.k}
          </text>
          <text x="234" y={94 + i * 44} fontSize="11.5" fontWeight="600" fill="var(--color-foreground)" fontFamily="var(--font-sans)" style={{ fontStretch: "100%" }}>
            {f.v}
          </text>
        </motion.g>
      ))}
    </Stage>
  );
}

function SceneMobile({ animate }: SceneProps) {
  const { t } = useI18n();
  return (
    <Stage>
      <rect x="135" y="18" width="130" height="250" rx="24" {...chip} strokeWidth="2" />
      <rect x="178" y="28" width="44" height="6" rx="3" fill="var(--color-border)" />
      {[0, 1, 2].map((i) => (
        <motion.g
          key={i}
          initial={animate ? { opacity: 0, y: 10 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 * i, duration: 0.4 }}
        >
          <rect x="149" y={56 + i * 50} width="102" height="40" rx="9" fill="var(--color-secondary)" />
          <circle cx="166" cy={76 + i * 50} r="8" fill={i === 1 ? "var(--brand-magenta)" : "var(--brand-cyan)"} opacity="0.85" />
          <rect x="180" y={70 + i * 50} width="56" height="5" rx="2.5" fill="var(--color-muted-foreground)" opacity="0.5" />
          <rect x="180" y={80 + i * 50} width="36" height="5" rx="2.5" fill="var(--color-border)" />
        </motion.g>
      ))}
      <motion.g
        initial={animate ? { opacity: 0, x: 30 } : false}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.5, ease: [0.2, 0.7, 0.1, 1] }}
      >
        <rect x="190" y="204" width="200" height="50" rx="12" {...chip} />
        <circle cx="210" cy="229" r="8" fill="var(--brand-cyan)" />
        <text x="226" y="225" fontSize="11" fontWeight="600" fill="var(--color-foreground)" fontFamily="var(--font-sans)" style={{ fontStretch: "100%" }}>
          {t("Visita registrada", "Visit logged", "Visita registrada", "Visite enregistrée")}
        </text>
        <text x="226" y="240" fontSize="9.5" fill="var(--color-muted-foreground)" fontFamily="var(--font-sans)" style={{ fontStretch: "100%" }}>
          {t(
            "Sincronizado al volver la señal",
            "Synced once back online",
            "Sincronizado ao voltar o sinal",
            "Synchronisé dès reconnexion",
          )}
        </text>
      </motion.g>
    </Stage>
  );
}

function SceneData({ animate }: SceneProps) {
  const { t } = useI18n();
  const g = useGradient();
  const bars = [62, 88, 74, 118, 104, 146, 168];
  return (
    <Stage>
      {g.def}
      <rect x="30" y="24" width="340" height="230" rx="14" {...chip} />
      <Label x={50} y={52} anchor="start">
        {t("Indicadores por mes", "Monthly performance", "Indicadores por mês", "Indicateurs mensuels")}
      </Label>
      {[0, 1, 2].map((i) => (
        <line key={i} x1="50" x2="350" y1={110 + i * 40} y2={110 + i * 40} stroke="var(--color-border)" strokeDasharray="3 5" />
      ))}
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={58 + i * 42}
          width="26"
          rx="5"
          fill={g.url}
          initial={animate ? { y: 232, height: 0 } : false}
          animate={{ y: 232 - h, height: h }}
          transition={{ delay: 0.06 * i, duration: 0.6, ease: [0.2, 0.7, 0.1, 1] }}
        />
      ))}
      <motion.path
        d="M71 176 L113 150 L155 162 L197 120 L239 132 L281 92 L323 70"
        stroke="var(--brand-magenta)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      />
    </Stage>
  );
}

function SceneSupport({ animate }: SceneProps) {
  const { t, pick } = useI18n();
  const g = useGradient();
  const checks = pick({
    es: ["Servidores", "Base de datos", "Respaldos"],
    en: ["Servers", "Database", "Backups"],
    pt: ["Servidores", "Banco de dados", "Backups"],
    fr: ["Serveurs", "Base de données", "Sauvegardes"],
  });
  return (
    <Stage>
      {g.def}
      <rect x="30" y="30" width="340" height="120" rx="14" {...chip} />
      <Label x={50} y={56} anchor="start">
        {t("Monitoreo en línea", "Live monitoring", "Monitoramento ao vivo", "Supervision en direct")}
      </Label>
      <motion.path
        d="M50 110 H120 L132 84 L146 134 L160 70 L174 118 L186 110 H260 L272 92 L284 124 L296 110 H350"
        stroke={g.url}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
      {checks.map((c, i) => (
        <motion.g
          key={c}
          initial={animate ? { opacity: 0, y: 8 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + i * 0.15 }}
        >
          <rect x={30 + i * 116} y="170" width="108" height="56" rx="12" {...chip} />
          <circle cx={44 + i * 116} cy="198" r="5" fill="oklch(0.72 0.17 155)" />
          {animate && (
            <circle cx={44 + i * 116} cy="198" r="5" fill="none" stroke="oklch(0.72 0.17 155)">
              <animate attributeName="r" values="6;12" dur="1.8s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
              <animate attributeName="opacity" values="0.8;0" dur="1.8s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
            </circle>
          )}
          <text x={56 + i * 116} y="202" fontSize="10.5" fontWeight="600" fill="var(--color-foreground)" fontFamily="var(--font-sans)" style={{ fontStretch: "100%" }}>
            {c}
          </text>
        </motion.g>
      ))}
    </Stage>
  );
}
