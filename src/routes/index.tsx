import { createFileRoute } from "@tanstack/react-router";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import { lazy, Suspense, useRef, type CSSProperties } from "react";
import { ClientsStrip, ProjectsSection } from "@/components/site/ProjectsSection";
import { OperationMap } from "@/components/site/OperationMap";
import { openContact } from "@/components/site/contactModalStore";
import { ProductsSection } from "@/components/site/ProductsSection";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useScrollReveal } from "@/components/site/useScrollReveal";
import { useI18n } from "@/lib/i18n";

const ServicesSection = lazy(() =>
  import("@/components/site/ServicesSection").then((m) => ({ default: m.ServicesSection })),
);
const ProcessSection = lazy(() =>
  import("@/components/site/ProcessSection").then((m) => ({ default: m.ProcessSection })),
);
const StandardsSection = lazy(() =>
  import("@/components/site/StandardsSection").then((m) => ({ default: m.StandardsSection })),
);
const FaqSection = lazy(() =>
  import("@/components/site/FaqSection").then((m) => ({ default: m.FaqSection })),
);
const ClosingSection = lazy(() =>
  import("@/components/site/ClosingSection").then((m) => ({ default: m.ClosingSection })),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cerebiia S.A.S — Desarrollo de software a la medida en Cúcuta y Colombia" },
      {
        name: "description",
        content:
          "Empresa de desarrollo de software a la medida en Cúcuta, Norte de Santander y Colombia. Plataformas web, apps móviles, integraciones ERP/CRM, IA aplicada y 5 plataformas SaaS propias.",
      },
      {
        name: "keywords",
        content:
          "desarrollo de software Cúcuta, empresa de software Cúcuta, software a la medida Colombia, desarrollo de aplicaciones Norte de Santander, integraciones ERP CRM, inteligencia artificial empresas Colombia, Cerebiia",
      },
      {
        property: "og:title",
        content: "Cerebiia S.A.S — Desarrollo de software a la medida en Cúcuta y Colombia",
      },
      {
        property: "og:description",
        content:
          "Diseñamos software a la medida, integraciones e IA aplicada para empresas en Cúcuta, Colombia y Latinoamérica. Cotice su proyecto o agende una sesión técnica.",
      },
      { property: "og:url", content: "https://cerebiia.com/" },
      { property: "og:type", content: "website" },
      {
        name: "twitter:title",
        content: "Cerebiia S.A.S — Desarrollo de software en Cúcuta y Colombia",
      },
      {
        name: "twitter:description",
        content:
          "Software a la medida, integraciones, IA aplicada y plataformas propias para empresas en Colombia.",
      },
    ],
    links: [{ rel: "canonical", href: "https://cerebiia.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "¿Cómo se define el presupuesto y la forma de pago?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "En la fase de descubrimiento definimos un alcance claro con rango de inversión y cronograma por escrito. Trabajamos por hitos verificables o sprints quincenales sin cobros ocultos.",
              },
            },
            {
              "@type": "Question",
              name: "¿Cuánto tarda ver una primera versión funcionando?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "En las semanas 2 y 3 ya cuenta con un prototipo navegable. Desde ahí entregamos demos funcionales cada dos semanas; la mayoría de las primeras versiones salen entre 6 y 12 semanas.",
              },
            },
            {
              "@type": "Question",
              name: "¿De quién es el código fuente cuando desarrollan a la medida?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "En todo proyecto de desarrollo a la medida, el 100 % del código fuente, los repositorios y la propiedad intelectual quedan a nombre de su empresa.",
              },
            },
            {
              "@type": "Question",
              name: "¿Qué ocurre después de lanzar a producción?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Acompañamos la salida en vivo, capacitamos a su equipo y ofrecemos planes de soporte, monitoreo continuo y evolución trimestral con SLA definidos.",
              },
            },
            {
              "@type": "Question",
              name: "¿Trabajan únicamente con empresas en Colombia?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Nuestra base de ingeniería está en Cúcuta, Colombia, y trabajamos de forma remota con empresas en toda Colombia, Latinoamérica, Estados Unidos y Europa.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

function Index() {
  useScrollReveal();
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  // Al salir del hero: el texto sube y se apaga, el mapa se queda un poco atrás.
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -72]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0.2]);
  const mapY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 56]);
  const mapScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.95]);

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      {/* Cortina de entrada: solo en la primera visita de la sesión */}
      <div className="cb-intro" aria-hidden>
        <img src="/logo.png" alt="" className="cb-intro__mark" />
        <span className="cb-intro__name">CEREBIIA</span>
        <span className="cb-intro__line signal-line-x" />
      </div>

      <SiteHeader />

      <main id="contenido">
        {/* Hero */}
        <section ref={heroRef} className="relative overflow-hidden">
          {/* Planos diagonales luminosos en escritorio */}
          <div
            className="cb-hero-plane pointer-events-none absolute top-0 right-0 hidden h-[640px] w-[58%] opacity-90 lg:block dark:opacity-55"
            style={{
              maskImage: "linear-gradient(to bottom, transparent 0%, black 14%, black 76%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 14%, black 76%, transparent 100%)",
            }}
            aria-hidden
          />
          <div
            className="cb-hero-plane-accent pointer-events-none absolute top-4 right-0 hidden h-[520px] w-[50%] opacity-85 lg:block dark:opacity-45"
            style={{
              maskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 78%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 18%, black 78%, transparent 100%)",
            }}
            aria-hidden
          />
          {/* Atmósfera luminosa dedicada para móvil y tablet (< lg) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[560px] lg:hidden"
            style={{
              background:
                "radial-gradient(85% 55% at 50% 0%, color-mix(in oklab, var(--brand-cyan) 16%, transparent), transparent 68%), radial-gradient(75% 50% at 92% 44%, color-mix(in oklab, var(--brand-violet) 15%, transparent), transparent 72%), radial-gradient(65% 45% at 8% 52%, color-mix(in oklab, var(--brand-blue) 12%, transparent), transparent 70%)",
            }}
            aria-hidden
          />
          <div
            className="cb-hero-plane pointer-events-none absolute top-44 -right-12 h-[340px] w-[115%] -skew-y-6 opacity-55 lg:hidden dark:opacity-35"
            style={{
              maskImage: "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
            }}
            aria-hidden
          />
          {/* Halo suave adicional para escritorio */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-[760px] opacity-70 lg:block dark:opacity-90"
            style={{
              background:
                "radial-gradient(48% 48% at 78% 36%, color-mix(in oklab, var(--brand-blue) 14%, transparent), transparent 72%), radial-gradient(36% 38% at 14% 18%, color-mix(in oklab, var(--brand-cyan) 8%, transparent), transparent 70%)",
            }}
            aria-hidden
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pt-5 pb-10 sm:gap-12 sm:px-5 sm:pt-10 sm:pb-12 md:pt-16 lg:grid-cols-[0.98fr_1.06fr] lg:gap-10 lg:pt-20 lg:pb-18">
            <m.div
              style={{ y: textY, opacity: textOpacity }}
              className="min-w-0 text-center lg:text-left"
            >
              <h1 className="display-wide mx-auto max-w-[14ch] text-[2.35rem] leading-[1.03] font-extrabold tracking-tight sm:max-w-none sm:text-6xl lg:mx-0 lg:text-[4.5rem]">
                <span className="cb-line">
                  <span style={d(90)}>{t("Software que", "Software that", "Software que", "Un logiciel qui")}</span>
                </span>
                <span className="cb-line">
                  <span style={d(180)}>{t("piensa como", "thinks like", "pensa como", "pense comme")}</span>
                </span>
                <span className="cb-line">
                  <span style={d(270)}>
                    {t("su empresa", "your business", "sua empresa", "votre entreprise")}
                    <span className="text-brand-cyan">.</span>
                  </span>
                </span>
              </h1>

              <p
                className="cb-fade mx-auto mt-4 max-w-[30rem] text-[15px] leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg lg:mx-0 lg:max-w-[31rem]"
                style={d(430)}
              >
                {t(
                  "Diseñamos software a la medida y operamos cinco plataformas propias en producción. Un mismo equipo de ingeniería, del primer prototipo al soporte diario.",
                  "We engineer custom software and operate five proprietary platforms in production. One dedicated team, from first prototype to daily support.",
                  "Desenvolvemos software sob medida e operamos cinco plataformas próprias em produção. Uma única equipe de engenharia, do primeiro protótipo ao suporte diário.",
                  "Nous concevons des logiciels sur mesure et exploitons cinq plateformes propriétaires en production. Une seule équipe d'ingénierie, du premier prototype au support quotidien.",
                )}
              </p>

              <div
                className="cb-fade mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-3 lg:justify-start"
                style={d(560)}
              >
                <button
                  type="button"
                  onClick={() => openContact("cotizar")}
                  className="btn-solid group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold sm:px-6 sm:py-3.5 sm:text-[15px]"
                >
                  <span>{t("Cotizar mi proyecto", "Request a quote", "Orçar meu projeto", "Demander un devis")}</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </button>
                <button
                  type="button"
                  onClick={() => openContact("agendar")}
                  className="btn-outline inline-flex items-center justify-center gap-2 rounded-xl bg-card/85 px-5 py-3 text-sm font-semibold backdrop-blur-sm sm:px-6 sm:py-3.5 sm:text-[15px]"
                >
                  <CalendarDays className="size-4 text-brand-cyan" aria-hidden />
                  <span>{t("Agendar una sesión", "Book a session", "Agendar uma sessão", "Réserver une session")}</span>
                </button>
              </div>

              {/* Cifras de respaldo claras: barra compacta con divisores en móvil, editorial en escritorio */}
              <dl
                className="cb-fade mx-auto mt-7 grid max-w-[31rem] grid-cols-3 divide-x divide-border/75 rounded-2xl border border-border/75 bg-card/75 px-1 py-3.5 shadow-[0_10px_30px_-20px_rgba(12,18,48,0.12)] backdrop-blur-md sm:mt-10 lg:mx-0 lg:gap-5 lg:divide-x-0 lg:rounded-none lg:border-0 lg:border-t lg:border-border/80 lg:bg-transparent lg:px-0 lg:pt-6 lg:pb-0 lg:shadow-none lg:backdrop-blur-none"
                style={d(680)}
              >
                <div className="flex flex-col-reverse px-2 lg:px-0">
                  <dt className="mt-1 text-[11px] leading-tight text-muted-foreground sm:text-xs">
                    {t("Empresas activas", "Active companies", "Empresas ativas", "Entreprises actives")}
                  </dt>
                  <dd className="display-wide whitespace-nowrap text-xl font-extrabold text-foreground tabular-nums sm:text-[1.75rem]">
                    +50
                  </dd>
                </div>
                <div className="flex flex-col-reverse px-2 lg:px-0">
                  <dt className="mt-1 text-[11px] leading-tight text-muted-foreground sm:text-xs">
                    {t("Plataformas propias", "Proprietary platforms", "Plataformas próprias", "Plateformes propres")}
                  </dt>
                  <dd className="display-wide whitespace-nowrap text-xl font-extrabold text-foreground tabular-nums sm:text-[1.75rem]">
                    5
                  </dd>
                </div>
                <div className="flex flex-col-reverse px-2 lg:px-0">
                  <dt className="mt-1 text-[11px] leading-tight text-muted-foreground sm:text-xs">
                    {t("Respuesta técnica", "Technical reply", "Resposta técnica", "Réponse technique")}
                  </dt>
                  <dd className="display-wide whitespace-nowrap text-xl font-extrabold text-foreground tabular-nums sm:text-[1.75rem]">
                    &lt; 24 h
                  </dd>
                </div>
              </dl>
            </m.div>

            <m.div style={{ y: mapY, scale: mapScale }} className="min-w-0">
              <OperationMap className="lg:max-w-none" />
            </m.div>
          </div>

          {/* Clientes reales, a la vista desde el primer scroll */}
          <div
            className="cb-fade relative mx-auto max-w-7xl px-4 pb-12 sm:px-5 sm:pb-16 md:pb-20"
            style={d(920)}
          >
            <ClientsStrip />
          </div>
        </section>

        <ProductsSection />

        <ProjectsSection />

        <Suspense fallback={<div className="min-h-40" aria-hidden />}>
          <ServicesSection />

          <ProcessSection />

          <StandardsSection />

          <FaqSection />

          <ClosingSection />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}
