import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { useI18n, type Lang } from "@/lib/i18n";

type FaqItem = {
  id: string;
  question: Record<Lang, string>;
  answer: Record<Lang, string>;
};

const FAQS: FaqItem[] = [
  {
    id: "pricing",
    question: {
      es: "¿Cómo se define el presupuesto y la forma de pago?",
      en: "How are budget and payment milestones structured?",
      pt: "Como são definidos o orçamento e a forma de pagamento?",
      fr: "Comment sont définis le budget et les modalités de paiement ?",
    },
    answer: {
      es: "En la fase de descubrimiento definimos un alcance claro con rango de inversión y cronograma por escrito. Trabajamos por hitos verificables o sprints quincenales: usted paga contra avances reales que puede probar, sin cobros ocultos.",
      en: "During discovery we lock in a written scope, investment range, and timeline. We bill against verifiable milestones or bi-weekly sprints—you pay for working progress you can test, with zero hidden fees.",
      pt: "Na fase de descoberta definimos escopo, faixa de investimento e cronograma por escrito. Trabalhamos por marcos verificáveis ou sprints quinzenais: você paga por entregas reais que pode testar, sem custos ocultos.",
      fr: "Lors de la phase de découverte, nous fixons par écrit un périmètre clair, un budget et un calendrier. Nous fonctionnons par jalons vérifiables ou sprints bimensuels, sans frais cachés.",
    },
  },
  {
    id: "timeline",
    question: {
      es: "¿Cuánto tarda ver una primera versión funcionando?",
      en: "How soon can we see a first working version?",
      pt: "Quanto tempo leva para ver uma primeira versão funcionando?",
      fr: "En combien de temps voit-on une première version fonctionnelle ?",
    },
    answer: {
      es: "En las semanas 2 y 3 ya cuenta con un prototipo navegable para validar flujos con su equipo. Desde ahí entregamos demos funcionales cada dos semanas; la mayoría de las primeras versiones en producción salen entre 6 y 12 semanas según complejidad.",
      en: "Within weeks 2–3 you receive a clickable prototype to validate flows with your team. From there we ship live demos every two weeks; most first production releases launch in 6 to 12 weeks depending on scope.",
      pt: "Nas semanas 2 e 3 você já recebe um protótipo navegável para validar fluxos com sua equipe. A partir daí entregamos demos funcionais a cada duas semanas; a maioria das primeiras versões vai ao ar entre 6 e 12 semanas.",
      fr: "Dès les semaines 2 à 3, vous disposez d'un prototype cliquable pour valider les parcours. Ensuite, nous livrons des démos fonctionnelles toutes les deux semaines ; la plupart des premières versions sortent en 6 à 12 semaines.",
    },
  },
  {
    id: "ip",
    question: {
      es: "¿De quién es el código fuente cuando desarrollan a la medida?",
      en: "Who owns the source code in custom software projects?",
      pt: "De quem é o código-fonte no desenvolvimento sob medida?",
      fr: "À qui appartient le code source en développement sur mesure ?",
    },
    answer: {
      es: "En todo proyecto de desarrollo a la medida, el 100 % del código fuente, los repositorios y la propiedad intelectual quedan a nombre de su empresa. Nuestras cinco plataformas propias (Calidad, Operex, RH, ZÜPA y Data) operan bajo modelo de suscripción.",
      en: "In every custom software engagement, 100% of the source code, repositories, and intellectual property belong to your company. Our five proprietary platforms (Calidad, Operex, HR, ZÜPA, and Data) operate under a subscription model.",
      pt: "Em todo projeto de desenvolvimento sob medida, 100% do código-fonte, repositórios e propriedade intelectual pertencem à sua empresa. Nossas cinco plataformas próprias (Calidad, Operex, RH, ZÜPA e Data) funcionam por assinatura.",
      fr: "Pour tout projet sur mesure, 100 % du code source, des dépôts et de la propriété intellectuelle appartiennent à votre entreprise. Nos cinq plateformes propres fonctionnent sur abonnement.",
    },
  },
  {
    id: "support",
    question: {
      es: "¿Qué ocurre después de lanzar a producción?",
      en: "What happens after we launch to production?",
      pt: "O que acontece depois do lançamento em produção?",
      fr: "Que se passe-t-il après la mise en production ?",
    },
    answer: {
      es: "No desaparecemos al entregar. Acompañamos la salida en vivo, capacitamos a su equipo y ofrecemos planes de soporte, monitoreo continuo y evolución trimestral con acuerdos de nivel de servicio (SLA) definidos.",
      en: "We don't disappear after handoff. We guide the production rollout, train your team, and offer ongoing support, 24/7 monitoring, and quarterly roadmap evolution backed by clear SLAs.",
      pt: "Não desaparecemos após a entrega. Acompanhamos a entrada em produção, treinamos sua equipe e oferecemos suporte contínuo, monitoramento e evolução planejada com SLA claro.",
      fr: "Nous ne disparaissons pas après la livraison. Nous accompagnons le lancement, formons vos équipes et proposons support, supervision continue et évolutions avec des SLA clairs.",
    },
  },
  {
    id: "international",
    question: {
      es: "¿Trabajan únicamente con empresas en Colombia?",
      en: "Do you only work with companies in Colombia?",
      pt: "Vocês trabalham apenas com empresas na Colômbia?",
      fr: "Travaillez-vous uniquement avec des entreprises en Colombie ?",
    },
    answer: {
      es: "Nuestra base de ingeniería está en Colombia, pero trabajamos de forma remota con empresas en toda Latinoamérica, Estados Unidos y Europa, con atención y documentación en español, inglés, portugués y francés.",
      en: "Our engineering hub is based in Colombia, and we collaborate remotely with companies across Latin America, the United States, and Europe—in Spanish, English, Portuguese, and French.",
      pt: "Nossa base de engenharia fica na Colômbia, mas atuamos remotamente com empresas em toda a América Latina, Estados Unidos e Europa, com atendimento em português, espanhol, inglês e francês.",
      fr: "Notre centre d'ingénierie est basé en Colombie, mais nous travaillons à distance avec des entreprises en Amérique latine, aux États-Unis et en Europe, en français, anglais, espagnol et portugais.",
    },
  },
];

export function FaqSection() {
  const { t, pick } = useI18n();
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQS[0]!.id);

  return (
    <section className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-5 sm:py-20 md:py-28">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2
              data-reveal="mask"
              className="display-wide text-[1.9rem] leading-[1.08] font-bold sm:text-4xl md:text-5xl"
            >
              {t(
                "Preguntas frecuentes",
                "Frequently asked questions",
                "Perguntas frequentes",
                "Questions fréquentes",
              )}
            </h2>
            <p
              data-reveal="up"
              style={{ "--d": 120 } as CSSProperties}
              className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground"
            >
              {t(
                "Respuestas directas sobre cómo contratamos, entregamos y cuidamos el software de su empresa.",
                "Direct answers on how we scope, deliver, and support your company's software.",
                "Respostas diretas sobre como contratamos, entregamos e cuidamos do software da sua empresa.",
                "Réponses directes sur notre façon de cadrer, livrer et maintenir vos logiciels.",
              )}
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-border border-y border-border">
              {FAQS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span
                        className={`text-base font-semibold transition-colors sm:text-lg ${
                          isOpen
                            ? "text-foreground"
                            : "text-foreground/85 group-hover:text-foreground"
                        }`}
                      >
                        {pick(item.question)}
                      </span>
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-brand-cyan/50 bg-brand-cyan/10 text-brand-cyan"
                            : "border-border bg-card text-muted-foreground group-hover:border-foreground/30 group-hover:text-foreground"
                        }`}
                        aria-hidden
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          key="answer"
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.2, 0.7, 0.1, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-10 text-[15px] leading-relaxed text-muted-foreground">
                            {pick(item.answer)}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
