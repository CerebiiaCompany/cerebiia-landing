import { SpotlightCard } from "@/components/site/SpotlightCard";
import { useI18n, type Lang } from "@/lib/i18n";
import { FileCode2, GitBranch, LockKeyhole, ShieldCheck } from "lucide-react";
import type { CSSProperties } from "react";

type Standard = {
  code: string;
  icon: typeof FileCode2;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  tag: Record<Lang, string>;
};

const STANDARDS: Standard[] = [
  {
    code: "01",
    icon: FileCode2,
    title: {
      es: "Propiedad intelectual 100 % suya",
      en: "100% IP & source code ownership",
      pt: "Propriedade intelectual 100% sua",
      fr: "Propriété intellectuelle 100 % vôtre",
    },
    text: {
      es: "En nuestros proyectos de desarrollo a la medida, el código fuente, los repositorios, la documentación y la infraestructura quedan a nombre de su empresa desde el primer día. Sin dependencias forzadas.",
      en: "In our custom software projects, source code, repositories, documentation, and cloud infrastructure belong to your company from day one. Zero vendor lock-in.",
      pt: "Nos projetos de desenvolvimento sob medida, o código-fonte, os repositórios, a documentação e a infraestrutura ficam em nome da sua empresa desde o primeiro dia. Sem aprisionamento tecnológico.",
      fr: "Pour nos projets de développement sur mesure, le code source, les dépôts, la documentation et l'infrastructure appartiennent à votre entreprise dès le premier jour. Zéro dépendance imposée.",
    },
    tag: {
      es: "En software a la medida",
      en: "Custom software",
      pt: "Em software sob medida",
      fr: "Logiciel sur mesure",
    },
  },
  {
    code: "02",
    icon: LockKeyhole,
    title: {
      es: "Seguridad y cumplimiento (Ley 1581)",
      en: "Security & data compliance",
      pt: "Segurança e conformidade de dados",
      fr: "Sécurité et conformité des données",
    },
    text: {
      es: "Cifrado en tránsito y en reposo, control de accesos por roles, auditoría de eventos y acuerdo de confidencialidad (NDA) desde la primera sesión.",
      en: "Encryption in transit and at rest, role-based access control, full event auditing, and NDA available from the very first conversation.",
      pt: "Criptografia em trânsito e em repouso, controle de acesso por perfis, auditoria de eventos e NDA disponível desde a primeira reunião.",
      fr: "Chiffrement en transit et au repos, contrôle d'accès par rôles, journalisation d'audit et NDA disponible dès le premier échange.",
    },
    tag: {
      es: "NDA y trazabilidad",
      en: "NDA & audit trails",
      pt: "NDA e rastreabilidade",
      fr: "NDA et traçabilité",
    },
  },
  {
    code: "03",
    icon: GitBranch,
    title: {
      es: "Ambientes separados y CI/CD",
      en: "Staging environments & CI/CD",
      pt: "Ambientes isolados e CI/CD",
      fr: "Environnements dédiés et CI/CD",
    },
    text: {
      es: "Cada cambio pasa por pruebas automatizadas y un ambiente de validación antes de llegar a producción, con respaldos programados y recuperación rápida.",
      en: "Every change goes through automated checks and a staging environment before reaching production, backed by automated backups and fast rollback.",
      pt: "Cada alteração passa por validações automatizadas e ambiente de homologação antes da produção, com backups programados.",
      fr: "Chaque évolution passe par des vérifications automatisées et un environnement de préproduction avant la mise en ligne, avec sauvegardes planifiées.",
    },
    tag: {
      es: "Despliegues controlados",
      en: "Controlled releases",
      pt: "Entregas controladas",
      fr: "Déploiements maîtrisés",
    },
  },
  {
    code: "04",
    icon: ShieldCheck,
    title: {
      es: "Soporte y evolución con SLA claro",
      en: "Support & evolution backed by SLAs",
      pt: "Suporte e evolução com SLA claro",
      fr: "Support et évolution sous SLA clair",
    },
    text: {
      es: "Monitoreo activo, tiempos de respuesta definidos por contrato y continuidad con el mismo equipo de ingeniería que diseñó su plataforma.",
      en: "Active monitoring, contractual response times, and continuity with the same engineering team that architected your platform.",
      pt: "Monitoramento ativo, tempos de resposta definidos em contrato e continuidade com a mesma equipe que projetou sua plataforma.",
      fr: "Supervision active, temps de réponse contractuels et continuité assurée par l'équipe d'ingénierie qui a conçu votre plateforme.",
    },
    tag: {
      es: "Continuidad garantizada",
      en: "Guaranteed continuity",
      pt: "Continuidade garantida",
      fr: "Continuité garantie",
    },
  },
];

const ACCENTS = [
  "bg-brand-cyan/12 text-brand-cyan ring-brand-cyan/20",
  "bg-brand-blue/12 text-brand-blue ring-brand-blue/20",
  "bg-brand-magenta/12 text-brand-magenta ring-brand-magenta/20",
  "bg-brand-cyan/12 text-brand-cyan ring-brand-cyan/20",
] as const;

export function StandardsSection() {
  const { t, pick } = useI18n();

  return (
    <section className="dark relative overflow-hidden border-y border-white/10 bg-[oklch(0.155_0.048_275)] text-foreground">
      {/* Iluminación ambiental de marca */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 15% 15%, oklch(0.81 0.13 210 / 0.14), transparent 70%), radial-gradient(52% 65% at 88% 82%, oklch(0.64 0.23 302 / 0.14), transparent 72%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-5 sm:py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            data-reveal="mask"
            className="display-wide text-[1.9rem] leading-[1.08] font-bold text-white sm:text-4xl md:text-5xl"
          >
            {t(
              "Ingeniería seria, pensada para durar",
              "Serious engineering, built to last",
              "Engenharia séria, feita para durar",
              "Une ingénierie rigoureuse, pensée pour durer",
            )}
          </h2>
          <p
            data-reveal="up"
            style={{ "--d": 120 } as CSSProperties}
            className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {t(
              "Construimos software crítico para la operación diaria de su empresa con estándares claros de propiedad, seguridad y continuidad.",
              "We build mission-critical software for daily operations with clear guarantees on ownership, security, and operational continuity.",
              "Construímos software crítico para a operação diária da sua empresa com padrões claros de propriedade, segurança e continuidade.",
              "Nous concevons des logiciels critiques pour vos opérations quotidiennes avec des garanties claires de propriété, sécurité et continuité.",
            )}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2">
          {STANDARDS.map((item, i) => {
            const Icon = item.icon;
            const accent = ACCENTS[i % ACCENTS.length];
            return (
              <SpotlightCard
                key={item.code}
                data-reveal="up"
                style={{ "--d": i * 90 } as CSSProperties}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md transition-[border-color,transform,background-color] duration-300 hover:-translate-y-1 hover:border-brand-cyan/45 hover:bg-white/[0.065] sm:p-8"
              >
                <div className="relative z-[2] flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex size-12 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-105 ${accent}`}
                    >
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/75">
                      {pick(item.tag)}
                    </span>
                  </div>

                  <h3 className="display-wide mt-6 text-xl font-bold text-white sm:text-[1.35rem]">
                    {pick(item.title)}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-white/68">
                    {pick(item.text)}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
