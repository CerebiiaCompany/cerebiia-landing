import type { Lang } from "@/lib/i18n";

/**
 * Software propio de Cerebiia, vendido por suscripción.
 * Textos en español, inglés, portugués y francés; capturas reales en public/products.
 */
export type Product = {
  id: string;
  name: string;
  category: Record<Lang, string>;
  summary: Record<Lang, string>;
  features: Record<Lang, string[]>;
  image: string;
  logo: string;
  domain: string;
  link: { href: string; label: Record<Lang, string> };
};

export const PRODUCTS: Product[] = [
  {
    id: "calidad",
    name: "Cerebiia Calidad",
    category: {
      es: "Control de calidad",
      en: "Quality assurance",
      pt: "Controle de qualidade",
      fr: "Contrôle qualité",
    },
    summary: {
      es: "Registre, evalúe y analice el desempeño de sus agentes en tiempo real, con formularios de calidad, reportes de no conformidad y estadísticas.",
      en: "Track, evaluate, and analyze agent performance in real time with QA scorecards, non-conformity reports, and live analytics.",
      pt: "Registre, avalie e analise o desempenho de seus agentes em tempo real, com formulários de qualidade, relatórios de não conformidade e estatísticas.",
      fr: "Suivez, évaluez et analysez la performance de vos agents en temps réel grâce aux grilles qualité, rapports de non-conformité et statistiques.",
    },
    features: {
      es: [
        "Campañas y formularios de evaluación",
        "Alertas de problemas críticos",
        "Estadísticas y Pareto de defectos",
      ],
      en: [
        "Evaluation campaigns & scorecards",
        "Critical issue alerts",
        "Analytics & defect Pareto charts",
      ],
      pt: [
        "Campanhas e formulários de avaliação",
        "Alertas de problemas críticos",
        "Estatísticas e Pareto de defeitos",
      ],
      fr: [
        "Campagnes et grilles d'évaluation",
        "Alertes d'incidents critiques",
        "Statistiques et Pareto des défauts",
      ],
    },
    image: "/products/calidad.webp",
    logo: "/products/logo-calidad.png",
    domain: "calidad.cerebiia.com",
    link: {
      href: "https://calidad.cerebiia.com",
      label: {
        es: "Ingresar a la plataforma",
        en: "Open platform",
        pt: "Acessar a plataforma",
        fr: "Accéder à la plateforme",
      },
    },
  },
  {
    id: "operex",
    name: "Cerebiia Operex",
    category: {
      es: "Control de producción en planta",
      en: "Plant production control",
      pt: "Controle de produção fabril",
      fr: "Contrôle de production industrielle",
    },
    summary: {
      es: "Del insumo bruto al producto terminado: órdenes de producción, escaneo QR en piso, control de mermas y productividad de operarios en tiempo real.",
      en: "From raw material to finished goods: work orders, shop-floor QR scanning, scrap control, and live operator productivity.",
      pt: "Da matéria-prima ao produto acabado: ordens de produção, leitura QR no chão de fábrica, controle de perdas e produtividade em tempo real.",
      fr: "De la matière première au produit fini : ordres de fabrication, scan QR en atelier, suivi des pertes et productivité en temps réel.",
    },
    features: {
      es: [
        "Trazabilidad QR de lotes y maquila",
        "Liquidación automática al destajo",
        "OEE, paros y mermas en vivo",
      ],
      en: [
        "QR batch & contract manufacturing traceability",
        "Automated piece-rate payroll",
        "Live OEE, downtime & scrap metrics",
      ],
      pt: [
        "Rastreabilidade QR de lotes e terceirização",
        "Cálculo automático por produção",
        "OEE, paradas e perdas ao vivo",
      ],
      fr: [
        "Traçabilité QR des lots et sous-traitance",
        "Calcul automatique de la paie à la pièce",
        "TRS, arrêts et rebuts en direct",
      ],
    },
    image: "/products/operex.webp",
    logo: "/products/logo-operex.webp",
    domain: "operex.cerebiia.com",
    link: {
      href: "https://operex.cerebiia.com",
      label: {
        es: "Conocer Operex",
        en: "Explore Operex",
        pt: "Conhecer o Operex",
        fr: "Découvrir Operex",
      },
    },
  },
  {
    id: "recursos-humanos",
    name: "Cerebiia Recursos Humanos",
    category: {
      es: "Selección y gestión de talento",
      en: "Talent acquisition & HR",
      pt: "Seleção e gestão de talentos",
      fr: "Recrutement et gestion des talents",
    },
    summary: {
      es: "Automatice la contratación con test psicotécnico DISC, análisis de hojas de vida con IA y reportes en tiempo real.",
      en: "Automate hiring with built-in DISC psychometric testing, AI resume screening, and real-time recruitment reporting.",
      pt: "Automatize contratações com teste psicométrico DISC, análise de currículos com IA e relatórios em tempo real.",
      fr: "Automatisez vos recrutements avec le test psychométrique DISC, l'analyse de CV par IA et des rapports en temps réel.",
    },
    features: {
      es: [
        "Filtrado de hojas de vida con IA",
        "Test psicotécnico integrado",
        "Vacantes publicadas en varios canales",
      ],
      en: [
        "AI-powered resume screening",
        "Built-in DISC psychometric test",
        "Multi-channel job posting",
      ],
      pt: [
        "Triagem de currículos com IA",
        "Teste psicométrico integrado",
        "Vagas publicadas em vários canais",
      ],
      fr: [
        "Tri des CV assisté par IA",
        "Test psychométrique intégré",
        "Diffusion d'offres multicanal",
      ],
    },
    image: "/products/rh.webp",
    logo: "/products/logo-rh.png",
    domain: "recursos-humanos.cerebiia.com",
    link: {
      href: "https://recursos-humanos.cerebiia.com",
      label: {
        es: "Ingresar a la plataforma",
        en: "Open platform",
        pt: "Acessar a plataforma",
        fr: "Accéder à la plateforme",
      },
    },
  },
  {
    id: "zupa",
    name: "ZÜPA",
    category: {
      es: "Adelantos de nómina",
      en: "Earned wage access",
      pt: "Adiantamento salarial",
      fr: "Avance sur salaire",
    },
    summary: {
      es: "Sus empleados reciben parte del salario que ya trabajaron, cuando lo necesitan. ZÜPA pone el dinero; su empresa solo descuenta las cuotas en la nómina.",
      en: "Employees access part of the salary they already earned, whenever they need it. ZÜPA funds the advance; your company simply deducts installments via payroll.",
      pt: "Seus colaboradores recebem parte do salário já trabalhado quando precisam. A ZÜPA adianta o valor e a empresa apenas desconta em folha.",
      fr: "Vos employés perçoivent une partie du salaire déjà travaillé au moment opportun. ZÜPA finance l'avance et l'entreprise prélève simplement sur la paie.",
    },
    features: {
      es: [
        "Sin costo para la empresa",
        "De 1 a 3 cuotas, 100 % digital",
        "Panel con historial de cada adelanto",
      ],
      en: [
        "Zero cost for the employer",
        "1 to 3 installments, 100% digital",
        "Dashboard with full advance history",
      ],
      pt: [
        "Sem custo para a empresa",
        "De 1 a 3 parcelas, 100% digital",
        "Painel com histórico de cada adiantamento",
      ],
      fr: [
        "Sans coût pour l'entreprise",
        "En 1 à 3 mensualités, 100 % numérique",
        "Tableau de bord avec historique complet",
      ],
    },
    image: "/products/zupa.webp",
    logo: "/products/logo-zupa.png",
    domain: "zupapp.co",
    link: {
      href: "https://www.zupapp.co",
      label: {
        es: "Conocer ZÜPA",
        en: "Explore ZÜPA",
        pt: "Conhecer a ZÜPA",
        fr: "Découvrir ZÜPA",
      },
    },
  },
  {
    id: "data",
    name: "Cerebiia Data",
    category: {
      es: "Protección de datos, Ley 1581",
      en: "Data privacy & compliance",
      pt: "Proteção de dados e conformidade",
      fr: "Protection des données",
    },
    summary: {
      es: "Centralice consentimientos, políticas de tratamiento, registro de actividades y solicitudes ARCO, con evidencia auditable en cada paso.",
      en: "Centralize user consents, privacy policies, processing logs, and ARCO data requests with audit-ready evidence at every step.",
      pt: "Centralize consentimentos, políticas de privacidade, registros de tratamento e solicitações de titulares com evidências auditáveis.",
      fr: "Centralisez consentements, politiques de confidentialité, registres de traitement et demandes de droits avec preuves auditables.",
    },
    features: {
      es: [
        "Políticas de tratamiento con IA",
        "Alertas de vencimiento ARCO",
        "Evidencia lista para la SIC",
      ],
      en: [
        "AI-assisted privacy policies",
        "ARCO deadline alerts",
        "Audit-ready compliance evidence",
      ],
      pt: [
        "Políticas de privacidade com IA",
        "Alertas de prazos de atendimento",
        "Evidências prontas para auditoria",
      ],
      fr: [
        "Politiques de confidentialité par IA",
        "Alertes d'échéance des demandes",
        "Preuves prêtes pour l'audit",
      ],
    },
    image: "/products/data.webp",
    logo: "/products/logo-data.svg",
    domain: "data.cerebiia.com.co",
    link: {
      href: "https://data.cerebiia.com.co",
      label: {
        es: "Ingresar a la plataforma",
        en: "Open platform",
        pt: "Acessar a plataforma",
        fr: "Accéder à la plateforme",
      },
    },
  },
];
