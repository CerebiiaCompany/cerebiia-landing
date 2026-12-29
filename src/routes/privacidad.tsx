import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CONTACT_EMAIL } from "@/lib/contact";
import { useI18n, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad y tratamiento de datos — Cerebiia S.A.S" },
      {
        name: "description",
        content:
          "Política de tratamiento de datos personales de Cerebiia S.A.S conforme a la Ley 1581 de 2012 de Colombia.",
      },
      { property: "og:url", content: "https://cerebiia.com/privacidad" },
    ],
    links: [{ rel: "canonical", href: "https://cerebiia.com/privacidad" }],
  }),
  component: PrivacyPage,
});

const SECTIONS: { title: Record<Lang, string>; body: Record<Lang, string> }[] = [
  {
    title: {
      es: "1. Responsable del tratamiento",
      en: "1. Data controller",
      pt: "1. Controlador de dados",
      fr: "1. Responsable du traitement",
    },
    body: {
      es: "Cerebiia S.A.S, sociedad constituida en Colombia, es responsable del tratamiento de los datos personales suministrados a través de este sitio web y sus canales oficiales de contacto.",
      en: "Cerebiia S.A.S, incorporated in Colombia, is the data controller responsible for personal information submitted through this website and official contact channels.",
      pt: "A Cerebiia S.A.S, constituída na Colômbia, é responsável pelo tratamento dos dados pessoais fornecidos neste site e nos canais oficiais de contato.",
      fr: "Cerebiia S.A.S, société enregistrée en Colombie, est responsable du traitement des données personnelles transmises via ce site web et ses canaux officiels.",
    },
  },
  {
    title: {
      es: "2. Finalidad de los datos",
      en: "2. Purpose of data collection",
      pt: "2. Finalidade dos dados",
      fr: "2. Finalité des données",
    },
    body: {
      es: "Los datos que nos comparte (nombre, correo, teléfono, empresa y descripción del proyecto) se utilizan exclusivamente para responder solicitudes de cotización, agendar sesiones técnicas, enviar propuestas comerciales y prestar soporte.",
      en: "Information you share (name, email, phone, company, and project details) is used solely to respond to quote requests, schedule technical sessions, prepare proposals, and deliver support.",
      pt: "Os dados compartilhados (nome, e-mail, telefone, empresa e descrição do projeto) são usados exclusivamente para responder orçamentos, agendar sessões técnicas, enviar propostas e prestar suporte.",
      fr: "Les informations partagées (nom, e-mail, téléphone, entreprise et description du projet) servent uniquement à répondre aux demandes de devis, planifier des sessions techniques et assurer le support.",
    },
  },
  {
    title: {
      es: "3. Seguridad y confidencialidad",
      en: "3. Security & confidentiality",
      pt: "3. Segurança e confidencialidade",
      fr: "3. Sécurité et confidentialité",
    },
    body: {
      es: "No vendemos ni compartimos su información con terceros para fines publicitarios. Toda información sobre su operación y proyectos se maneja bajo estricta confidencialidad y podemos suscribir un acuerdo de confidencialidad (NDA) desde la primera reunión.",
      en: "We never sell or share your data with third parties for advertising. All project details are handled under strict confidentiality, and we can sign a mutual NDA from the first meeting.",
      pt: "Não vendemos nem compartilhamos seus dados com terceiros para fins publicitários. Todas as informações do seu projeto são tratadas com sigilo e podemos assinar NDA desde a primeira reunião.",
      fr: "Nous ne vendons ni ne partageons vos données à des fins publicitaires. Toutes les informations de votre projet restent strictement confidentielles et un NDA peut être signé dès le premier échange.",
    },
  },
  {
    title: {
      es: "4. Derechos del titular (Ley 1581 de 2012)",
      en: "4. Your rights (Colombian Law 1581 / ARCO)",
      pt: "4. Seus direitos como titular",
      fr: "4. Vos droits sur vos données",
    },
    body: {
      es: "En cualquier momento usted puede conocer, actualizar, rectificar o solicitar la supresión de sus datos personales, así como revocar la autorización otorgada, escribiendo a nuestro correo oficial.",
      en: "At any time you may access, update, rectify, or request deletion of your personal data, or revoke your consent, by emailing our official contact address.",
      pt: "A qualquer momento você pode acessar, atualizar, corrigir ou solicitar a exclusão dos seus dados pessoais, bem como revogar sua autorização, escrevendo para nosso e-mail oficial.",
      fr: "À tout moment, vous pouvez accéder à vos données, les rectifier, demander leur suppression ou retirer votre consentement en écrivant à notre adresse e-mail officielle.",
    },
  },
];

function PrivacyPage() {
  const { t, pick } = useI18n();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main id="contenido" className="mx-auto max-w-3xl px-4 py-16 sm:px-5 md:py-24">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          <span>{t("Volver al inicio", "Back to home", "Voltar ao início", "Retour à l'accueil")}</span>
        </Link>

        <div className="mt-8 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-card text-brand-cyan">
            <ShieldCheck className="size-5" aria-hidden />
          </span>
          <h1 className="display-wide text-3xl font-extrabold sm:text-4xl">
            {t(
              "Política de privacidad y datos",
              "Privacy & data policy",
              "Política de privacidade e dados",
              "Politique de confidentialité",
            )}
          </h1>
        </div>

        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {t(
            "Tratamiento de datos personales de Cerebiia S.A.S conforme a la Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013 de la República de Colombia.",
            "Personal data handling policy of Cerebiia S.A.S in compliance with Colombian Statutory Law 1581 of 2012 and applicable data protection standards.",
            "Política de tratamento de dados pessoais da Cerebiia S.A.S em conformidade com a Lei 1581 de 2012 e boas práticas de proteção de dados.",
            "Politique de traitement des données personnelles de Cerebiia S.A.S conformément à la loi 1581 de 2012 et aux standards de protection des données.",
          )}
        </p>

        <div className="mt-10 space-y-6">
          {SECTIONS.map((section) => (
            <section
              key={section.title.es}
              className="rounded-2xl border border-border bg-card p-6 sm:p-7"
            >
              <h2 className="display-wide text-lg font-bold text-foreground">
                {pick(section.title)}
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                {pick(section.body)}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface/60 p-6">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Mail className="size-4 shrink-0 text-brand-cyan" aria-hidden />
            <span>
              {t(
                "Consultas o solicitudes sobre sus datos:",
                "Questions or data requests:",
                "Dúvidas ou solicitações sobre seus dados:",
                "Questions ou demandes relatives à vos données :",
              )}
            </span>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-sm font-semibold text-foreground underline decoration-brand-cyan decoration-2 underline-offset-4 hover:text-brand-cyan"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
