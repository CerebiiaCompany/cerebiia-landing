import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BrainCircuit,
  CalendarDays,
  Check,
  Code2,
  Database,
  Plug,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { openContact } from "@/components/site/contactModalStore";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useI18n, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      { title: "Servicios de desarrollo de software en Cúcuta y Colombia — Cerebiia S.A.S" },
      {
        name: "description",
        content:
          "Desarrollo de software a la medida, integraciones con ERP y CRM, IA aplicada, apps móviles, tableros de datos y soporte continuo en Cúcuta, Norte de Santander y Colombia.",
      },
      {
        property: "og:title",
        content: "Servicios de desarrollo de software en Cúcuta y Colombia — Cerebiia S.A.S",
      },
      {
        property: "og:description",
        content:
          "Capacidades de ingeniería de Cerebiia: software a la medida, integraciones, IA aplicada, apps móviles, datos y soporte con SLA.",
      },
      { property: "og:url", content: "https://cerebiia.com/servicios" },
    ],
    links: [{ rel: "canonical", href: "https://cerebiia.com/servicios" }],
  }),
  component: ServiciosPage,
});

const SERVICES: {
  code: string;
  icon: typeof Code2;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  bullets: Record<Lang, string[]>;
}[] = [
  {
    code: "01",
    icon: Code2,
    title: {
      es: "Software a la medida",
      en: "Custom software",
      pt: "Software sob medida",
      fr: "Logiciel sur mesure",
    },
    text: {
      es: "Sistemas de gestión, portales de clientes, operaciones internas y flujos que ningún producto genérico resuelve.",
      en: "Management systems, client portals, internal operations, and workflows no off-the-shelf tool solves.",
      pt: "Sistemas de gestão, portais de clientes, operações internas e fluxos que nenhum produto genérico resolve.",
      fr: "Systèmes de gestion, portails clients, opérations internes et flux qu'aucun outil standard ne couvre.",
    },
    bullets: {
      es: ["Descubrimiento y arquitectura", "Entregas por sprints", "Código fuente 100 % suyo"],
      en: ["Discovery & architecture", "Sprint deliveries", "100% source code ownership"],
      pt: ["Descoberta e arquitetura", "Entregas por sprints", "Código-fonte 100% seu"],
      fr: ["Découverte et architecture", "Livraisons par sprints", "Code source 100 % vôtre"],
    },
  },
  {
    code: "02",
    icon: Plug,
    title: {
      es: "Integraciones y APIs",
      en: "Integrations & APIs",
      pt: "Integrações e APIs",
      fr: "Intégrations et API",
    },
    text: {
      es: "Conectamos su ecosistema: ERP, CRM, contabilidad, pasarelas de pago y operadores logísticos.",
      en: "We connect your ecosystem: ERP, CRM, accounting, payment gateways, and logistics carriers.",
      pt: "Conectamos seu ecossistema: ERP, CRM, contabilidade, pagamentos e operadores logísticos.",
      fr: "Nous connectons votre écosystème : ERP, CRM, comptabilité, paiements et transporteurs.",
    },
    bullets: {
      es: ["APIs REST propias", "Sincronizaciones programadas", "Trazabilidad de errores"],
      en: ["Custom REST APIs", "Scheduled syncs", "Full error traceability"],
      pt: ["APIs REST próprias", "Sincronizações programadas", "Rastreabilidade de erros"],
      fr: ["API REST dédiées", "Synchronisations planifiées", "Traçabilité complète des erreurs"],
    },
  },
  {
    code: "03",
    icon: BrainCircuit,
    title: { es: "IA aplicada", en: "Applied AI", pt: "IA aplicada", fr: "IA appliquée" },
    text: {
      es: "Asistentes internos, lectura automática de documentos, clasificación y automatización de tareas repetitivas.",
      en: "Internal assistants, automated document parsing, classification, and repetitive task automation.",
      pt: "Assistentes internos, leitura automática de documentos, classificação e automação de tarefas repetitivas.",
      fr: "Assistants internes, lecture automatique de documents, classification et automatisation des tâches répétitives.",
    },
    bullets: {
      es: ["Casos de uso medibles", "Datos bajo su control", "Costos por uso claros"],
      en: ["Measurable use cases", "Data under your control", "Transparent usage costs"],
      pt: ["Casos de uso mensuráveis", "Dados sob seu controle", "Custos de uso claros"],
      fr: ["Cas d'usage mesurables", "Données sous votre contrôle", "Coûts d'usage transparents"],
    },
  },
  {
    code: "04",
    icon: Smartphone,
    title: {
      es: "Aplicaciones móviles",
      en: "Mobile apps",
      pt: "Aplicativos móveis",
      fr: "Applications mobiles",
    },
    text: {
      es: "Apps para operación en campo, fuerza comercial o clientes finales, con backend propio.",
      en: "Apps for field operations, sales teams, or end customers, with a dedicated backend.",
      pt: "Apps para operação em campo, força comercial ou clientes finais, com backend próprio.",
      fr: "Applications pour équipes terrain, forces de vente ou clients finaux, avec backend dédié.",
    },
    bullets: {
      es: ["iOS y Android", "Modo con conexión intermitente", "Publicación en tiendas"],
      en: ["iOS & Android", "Offline-capable sync", "App Store & Play Store release"],
      pt: ["iOS e Android", "Modo com conexão intermitente", "Publicação nas lojas"],
      fr: ["iOS et Android", "Synchronisation hors ligne", "Publication sur les stores"],
    },
  },
  {
    code: "05",
    icon: Database,
    title: {
      es: "Datos y tableros",
      en: "Data & dashboards",
      pt: "Dados e painéis",
      fr: "Données et tableaux de bord",
    },
    text: {
      es: "Modelos de datos confiables e indicadores que la gerencia puede consultar sin pedir reportes.",
      en: "Reliable data models and live KPIs leadership can inspect without requesting reports.",
      pt: "Modelos de dados confiáveis e indicadores que a diretoria consulta sem pedir relatórios.",
      fr: "Modèles de données fiables et indicateurs consultables en direct sans demander de rapports.",
    },
    bullets: {
      es: ["Bodega de datos", "Tableros en vivo", "Alertas por umbrales"],
      en: ["Data warehousing", "Live dashboards", "Threshold alerts"],
      pt: ["Data warehouse", "Painéis ao vivo", "Alertas por limites"],
      fr: ["Entrepôt de données", "Tableaux de bord en direct", "Alertes par seuils"],
    },
  },
  {
    code: "06",
    icon: ShieldCheck,
    title: {
      es: "Soporte y evolución",
      en: "Support & evolution",
      pt: "Suporte e evolução",
      fr: "Support et évolution",
    },
    text: {
      es: "Acompañamiento posterior con acuerdos de servicio, monitoreo y mejoras planificadas.",
      en: "Ongoing partnership with clear SLAs, continuous monitoring, and planned iterations.",
      pt: "Acompanhamento contínuo com acordos de serviço, monitoramento e melhorias planejadas.",
      fr: "Accompagnement continu avec accords SLA, supervision et évolutions planifiées.",
    },
    bullets: {
      es: ["Tiempos de respuesta definidos", "Monitoreo y respaldos", "Roadmap trimestral"],
      en: ["Defined response times", "Monitoring & backups", "Quarterly roadmap"],
      pt: ["Tempos de resposta definidos", "Monitoramento e backups", "Roadmap trimestral"],
      fr: ["Temps de réponse définis", "Supervision et sauvegardes", "Feuille de route trimestrielle"],
    },
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.2, 0.7, 0.1, 1] } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

function ServiciosPage() {
  const { t, pick } = useI18n();
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />

      <main id="contenido" className="relative">
        {/* Atmósfera luminosa coherente con el Hero principal */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden"
          style={{
            maskImage: "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
          }}
          aria-hidden
        >
          <div className="cb-hero-plane absolute -top-10 right-[-6%] hidden h-[480px] w-[52%] opacity-75 lg:block dark:opacity-35" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 55% at 75% 15%, color-mix(in oklab, var(--brand-cyan) 12%, transparent), transparent 70%), radial-gradient(45% 50% at 15% 10%, color-mix(in oklab, var(--brand-violet) 8%, transparent), transparent 68%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16 md:py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl text-center sm:text-left"
          >
            <motion.h1
              variants={fadeUp}
              className="display-wide text-[2.2rem] leading-[1.05] font-extrabold tracking-tight sm:text-5xl md:text-[3.5rem]"
            >
              {t("Capacidades de ", "Capabilities at ", "Capacidades da ", "Les expertises de ")}
              <span className="brand-gradient-text">Cerebiia</span>
              <span className="text-brand-cyan">.</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg"
            >
              {t(
                "Trabajamos por resultados de negocio: menos trabajo manual, procesos trazables y decisiones con datos. Estas son las líneas de ingeniería con las que llegamos a cada proyecto.",
                "We build around business outcomes: less manual work, traceable operations, and data-driven decisions. These are the engineering capabilities we bring to every project.",
                "Trabalhamos focados em resultados de negócio: menos trabalho manual, processos rastreáveis e decisões com dados.",
                "Nous travaillons par résultats concrets : moins de tâches manuelles, processus traçables et décisions guidées par les données.",
              )}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start sm:gap-3"
            >
              <button
                type="button"
                onClick={() => openContact("cotizar")}
                className="btn-solid group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold sm:px-6 sm:py-3.5 sm:text-[15px]"
              >
                <span>
                  {t("Cotizar mi proyecto", "Request a quote", "Orçar meu projeto", "Demander un devis")}
                </span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </button>
              <button
                type="button"
                onClick={() => openContact("agendar")}
                className="btn-outline inline-flex items-center gap-2 rounded-xl bg-card/80 px-5 py-3 text-sm font-semibold backdrop-blur-sm sm:px-6 sm:py-3.5 sm:text-[15px]"
              >
                <CalendarDays className="size-4 text-brand-cyan" aria-hidden />
                <span>
                  {t("Agendar una sesión", "Book a session", "Agendar uma sessão", "Réserver une session")}
                </span>
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-3"
          >
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.code} variants={fadeUp}>
                  <SpotlightCard className="cb-surface-card group flex h-full flex-col overflow-hidden transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-brand-cyan/45">
                    <article className="relative z-[2] flex h-full flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-cyan/10 text-brand-cyan ring-1 ring-brand-cyan/15 transition-colors group-hover:bg-brand-cyan/15">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <span className="font-mono text-xs font-bold text-muted-foreground/70 tabular-nums">
                          {service.code}
                        </span>
                      </div>

                      <h2 className="display-wide mt-5 text-xl font-bold text-foreground">
                        {pick(service.title)}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {pick(service.text)}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-border/70 pt-4 text-sm text-foreground/85">
                        {pick(service.bullets).map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-cyan/14 text-brand-cyan">
                              <Check className="size-2.5" strokeWidth={3} aria-hidden />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>

          <SpotlightCard className="cb-surface-card mt-12 overflow-hidden sm:mt-14">
            <div className="signal-line-x h-[2px] w-full opacity-85" aria-hidden />
            <div className="relative z-[2] flex flex-col items-start gap-5 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="display-wide text-xl font-bold sm:text-2xl">
                  {t(
                    "¿No sabe por dónde empezar?",
                    "Not sure where to start?",
                    "Não sabe por onde começar?",
                    "Vous ne savez pas par où commencer ?",
                  )}
                </h2>
                <p className="mt-1.5 max-w-xl text-sm text-muted-foreground sm:text-base">
                  {t(
                    "Cuéntenos su necesidad en un formulario corto y le respondemos en menos de 24 h hábiles con un rango de inversión y tiempo.",
                    "Tell us what you need in a short form and we'll reply within 24 business hours with an estimated budget and timeline.",
                    "Conte sua necessidade em um formulário rápido e respondemos em menos de 24h úteis com uma faixa de investimento e prazo.",
                    "Décrivez votre besoin dans un court formulaire et nous vous répondrons sous 24 h ouvrées avec une estimation.",
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openContact("cotizar")}
                className="btn-solid group inline-flex shrink-0 items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
              >
                <span>
                  {t("Cotizar mi proyecto", "Request a quote", "Orçar meu projeto", "Demander un devis")}
                </span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </button>
            </div>
          </SpotlightCard>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
