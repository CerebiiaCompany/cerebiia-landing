import { SpotlightCard } from "@/components/site/SpotlightCard";
import { useI18n, type Lang } from "@/lib/i18n";
import type { CSSProperties } from "react";

export const PARTNERS = [
  { id: 1, name: "EnConcreto", image: "/enconcreto.png" },
  { id: 2, name: "Norte de Aventuras", image: "/norte-aventuras.png" },
  { id: 3, name: "CENS", image: "/cens.png" },
  { id: 4, name: "Happy BPO", image: "/happy-bpo.png" },
  { id: 5, name: "ASCONFIT", image: "/asconfit.png" },
  { id: 6, name: "ZERO BIKES", image: "/zero-bikes.png" },
];

type ProjectItem = {
  client: string;
  kind: Record<Lang, string>;
  description: Record<Lang, string>;
  image: string;
  span: string;
};

const PROJECTS: ProjectItem[] = [
  {
    client: "CENS",
    kind: {
      es: "Plataforma web y videojuego",
      en: "Web platform & game",
      pt: "Plataforma web e jogo",
      fr: "Plateforme web et jeu",
    },
    description: {
      es: "Experiencia gamificada de los CuidaMundos: el usuario elige a Purita, Jirol o Félix y asume el reto.",
      en: "Gamified CuidaMundos experience where players pick Purita, Jirol, or Félix and take on the challenge.",
      pt: "Experiência gamificada dos CuidaMundos: o usuário escolhe Purita, Jirol ou Félix e assume o desafio.",
      fr: "Expérience ludique CuidaMundos : l'utilisateur choisit Purita, Jirol ou Félix et relève le défi.",
    },
    image: "/project-cuidamundos.webp",
    span: "md:col-span-7",
  },
  {
    client: "Norte de Aventuras",
    kind: {
      es: "Videojuego educativo",
      en: "Educational video game",
      pt: "Jogo educativo",
      fr: "Jeu vidéo éducatif",
    },
    description: {
      es: "Con Kra se recorre la historia, la cultura, la flora y la fauna de Norte de Santander.",
      en: "Players explore the history, culture, flora, and wildlife of Norte de Santander alongside Kra.",
      pt: "Com Kra, os jogadores exploram a história, a cultura, a flora e a fauna de Norte de Santander.",
      fr: "Avec Kra, explorez l'histoire, la culture, la flore et la faune du Norte de Santander.",
    },
    image: "/project-norte-aventuras.webp",
    span: "md:col-span-5",
  },
  {
    client: "Happy BPO",
    kind: {
      es: "Landing para directores",
      en: "Executive landing page",
      pt: "Landing para diretores",
      fr: "Page dédiée aux dirigeants",
    },
    description: {
      es: "Presenta cómo Happify combina automatización y agentes para una atención al cliente medible.",
      en: "Showcases how Happify blends automation and live agents for measurable customer support.",
      pt: "Mostra como a Happify combina automação e agentes para um atendimento ao cliente mensurável.",
      fr: "Présente comment Happify allie automatisation et agents pour un service client mesurable.",
    },
    image: "/project-happy-bpo.webp",
    span: "md:col-span-4",
  },
  {
    client: "EnConcreto",
    kind: {
      es: "Sitio web corporativo",
      en: "Corporate website",
      pt: "Site corporativo",
      fr: "Site web d'entreprise",
    },
    description: {
      es: "Catálogo y marca para un fabricante de prefabricados en concreto de Norte de Santander.",
      en: "Product catalog and brand presence for a precast concrete manufacturer in Colombia.",
      pt: "Catálogo e marca para um fabricante de pré-moldados de concreto na Colômbia.",
      fr: "Catalogue produits et image de marque pour un fabricant de béton préfabriqué en Colombie.",
    },
    image: "/project-enconcreto.webp",
    span: "md:col-span-4",
  },
  {
    client: "ASCONFIT",
    kind: {
      es: "Sitio web corporativo",
      en: "Corporate website",
      pt: "Site corporativo",
      fr: "Site web d'entreprise",
    },
    description: {
      es: "Primera firma certificada en Cúcuta ante la Junta Central de Contadores, con más de 30 años de trayectoria.",
      en: "Certified accounting firm in Cúcuta with over 30 years of industry track record.",
      pt: "Firma contábil certificada em Cúcuta com mais de 30 anos de trajetória.",
      fr: "Cabinet comptable certifié à Cúcuta avec plus de 30 ans d'expérience.",
    },
    image: "/project-asconfit.webp",
    span: "md:col-span-4",
  },
];

/** Prueba social justo después del hero: logos reales de clientes. */
export function ClientsStrip() {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-5 border-t border-border/80 pt-8 lg:flex-row lg:items-center lg:gap-12">
      <p className="shrink-0 lg:max-w-[15rem]">
        <span className="block font-semibold text-foreground">
          {t(
            "Más de 50 empresas e instituciones",
            "50+ companies & institutions",
            "Mais de 50 empresas e instituições",
            "Plus de 50 entreprises et institutions",
          )}
        </span>
        <span className="mt-1 block text-sm text-muted-foreground">
          {t(
            "ya operan con software de Cerebiia en Colombia.",
            "already run on Cerebiia software across Colombia.",
            "já operam com software da Cerebiia na Colômbia.",
            "utilisent déjà les logiciels Cerebiia en Colombie.",
          )}
        </span>
      </p>
      <ul className="group/logos grid flex-1 grid-cols-3 items-center gap-2.5 sm:grid-cols-6 sm:gap-3">
        {PARTNERS.map((partner) => (
          <li
            key={partner.id}
            className="flex h-12 items-center justify-center overflow-hidden rounded-xl bg-white/80 p-2 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_28px_-14px_rgb(15_23_42/0.14)] group-hover/logos:opacity-55 hover:!opacity-100 sm:h-14 sm:p-2.5 md:h-16 dark:border dark:border-border/70 dark:bg-white/95"
          >
            <img
              src={partner.image}
              alt={partner.name}
              className="max-h-full w-auto max-w-full object-contain"
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectsSection() {
  const { t, pick } = useI18n();
  return (
    <section id="proyectos" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-5 sm:py-20 md:py-28">
      <div className="flex flex-col gap-4 sm:gap-5 md:flex-row md:items-end md:justify-between">
        <h2
          data-reveal="mask"
          className="display-wide max-w-2xl text-[1.9rem] leading-[1.08] font-bold sm:text-4xl md:text-5xl"
        >
          {t(
            "Proyectos que ya están en uso",
            "Projects already in production",
            "Projetos já em operação",
            "Projets déjà en production",
          )}
        </h2>
        <p
          data-reveal="up"
          style={{ "--d": 150 } as CSSProperties}
          className="max-w-md text-lg leading-relaxed text-muted-foreground"
        >
          {t(
            "Plataformas web, aplicaciones y videojuegos para empresas e instituciones que confiaron en nosotros.",
            "Web platforms, applications, and interactive games shipped for organizations that trusted our team.",
            "Plataformas web, aplicações e jogos desenvolvidos para empresas e instituições que confiaram em nós.",
            "Plateformes web, applications et jeux conçus pour des entreprises et institutions qui nous font confiance.",
          )}
        </p>
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-12">
        {PROJECTS.map((project, i) => (
          <article key={project.client} className={`group ${project.span}`}>
            <SpotlightCard
              data-reveal="wipe"
              style={{ "--d": i < 2 ? i * 120 : (i - 2) * 120 } as CSSProperties}
              className="cb-surface-card overflow-hidden transition-[border-color,transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:border-brand-cyan/45"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`${pick(project.kind)} — ${project.client}`}
                  className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                    i < 2
                      ? "aspect-[16/10] object-center sm:aspect-auto sm:h-72 lg:h-[22rem]"
                      : "aspect-[16/9] object-top"
                  }`}
                  loading="lazy"
                  decoding="async"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 via-black/10 to-transparent opacity-55 transition-opacity duration-500 group-hover:opacity-75"
                  aria-hidden
                />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
                  {pick(project.kind)}
                </span>
              </div>
            </SpotlightCard>
            <div
              data-reveal="up"
              style={{ "--d": (i < 2 ? i * 120 : (i - 2) * 120) + 180 } as CSSProperties}
            >
              <h3 className="mt-4 text-xl font-bold transition-colors group-hover:text-brand-cyan">
                {project.client}
              </h3>
              <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                {pick(project.description)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
