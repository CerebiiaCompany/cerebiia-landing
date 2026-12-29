import { openContact } from "@/components/site/contactModalStore";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { CSSProperties } from "react";
import { PRODUCTS, type Product } from "@/lib/products";

/** Logo real del producto sobre una placa blanca limpia. */
function ProductLogo({ product }: { product: Product }) {
  return (
    <span className="flex h-10 shrink-0 items-center justify-center rounded-xl bg-white px-3 shadow-xs ring-1 ring-black/6">
      <img
        src={product.logo}
        alt={product.name}
        className="max-h-5 w-auto object-contain mix-blend-multiply"
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}

const SPANS = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "md:col-span-2 lg:col-span-2",
];

export function ProductsSection() {
  const { t, pick } = useI18n();

  return (
    <section id="productos" className="scroll-mt-20 border-y border-border/70 bg-surface/65">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-5 sm:py-20 md:py-28">
        {/* Encabezado centrado para romper la monotonía visual */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            data-reveal="mask"
            className="display-wide text-[1.9rem] leading-[1.08] font-bold sm:text-4xl md:text-5xl"
          >
            {t(
              "Software propio, listo para su empresa",
              "Proprietary software, ready for your team",
              "Software próprio, pronto para sua empresa",
              "Nos logiciels propres, prêts pour votre équipe",
            )}
          </h2>
          <p
            data-reveal="up"
            style={{ "--d": 120 } as CSSProperties}
            className="mt-4 text-lg leading-relaxed text-muted-foreground"
          >
            {t(
              "Además de construir a la medida, operamos cinco plataformas listas para usar por suscripción, con nuestro equipo de ingeniería detrás.",
              "Beyond custom development, we operate five subscription platforms ready to deploy today—backed directly by our engineering team.",
              "Além de desenvolver sob medida, operamos cinco plataformas prontas por assinatura, com nossa equipe de engenharia por trás.",
              "En plus du sur-mesure, nous exploitons cinq plateformes prêtes à l'emploi sur abonnement, soutenues par notre équipe d'ingénierie.",
            )}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2 lg:grid-cols-6">
          {PRODUCTS.map((product, i) => {
            const featured = i < 2;
            return (
              <SpotlightCard
                key={product.id}
                id={`producto-${product.id}`}
                data-reveal="up"
                style={{ "--d": featured ? i * 100 : (i - 2) * 100 } as CSSProperties}
                className={`cb-target-pulse cb-surface-card group flex scroll-mt-24 flex-col overflow-hidden transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-brand-cyan/45 ${SPANS[i]}`}
              >
                <article className="relative z-[2] flex flex-1 flex-col">
                  {/* Captura limpia a sangre con dominio flotante */}
                  <div className="relative overflow-hidden border-b border-border/70 bg-secondary/40">
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        featured ? "aspect-[16/9]" : "aspect-[16/10]"
                      }`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-30"
                      aria-hidden
                    />
                    <span className="absolute top-3 right-3 rounded-full border border-white/25 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white/95 backdrop-blur-md">
                      {product.domain}
                    </span>
                  </div>

                  {/* Ficha del producto */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <ProductLogo product={product} />
                      <span className="rounded-full bg-secondary/80 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        {pick(product.category)}
                      </span>
                    </div>

                    <h3 className="display-wide mt-4 text-lg font-bold text-foreground">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                      {pick(product.summary)}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-foreground/90">
                      {pick(product.features).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-cyan/14 text-brand-cyan">
                            <Check className="size-2.5" strokeWidth={3} aria-hidden />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
                      <a
                        href={product.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 rounded-xl bg-secondary/80 px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        <span>{pick(product.link.label)}</span>
                        <ArrowUpRight
                          className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden
                        />
                        <span className="sr-only">
                          {t(
                            " (abre en otra pestaña)",
                            " (opens in a new tab)",
                            " (abre em nova aba)",
                            " (ouvre un nouvel onglet)",
                          )}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          openContact(
                            "agendar",
                            t(
                              `Demostración de ${product.name}`,
                              `Live demo of ${product.name}`,
                              `Demonstração de ${product.name}`,
                              `Démo de ${product.name}`,
                            ),
                          )
                        }
                        className="text-xs font-semibold text-muted-foreground transition-colors hover:text-brand-cyan"
                      >
                        {t("Pedir demo", "Request demo", "Pedir demo", "Demander une démo")}
                      </button>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            );
          })}
        </div>

        <SpotlightCard
          data-reveal="up"
          className="cb-surface-card mt-10 overflow-hidden"
        >
          <div className="signal-line-x h-[2px] w-full opacity-80" aria-hidden />
          <div className="relative z-[2] flex flex-col items-start gap-5 p-6 md:flex-row md:items-center md:justify-between md:px-8 md:py-7">
            <div>
              <p className="text-xl font-semibold">
                {t(
                  "¿Quiere ver alguna funcionando en vivo?",
                  "Want to see one in action?",
                  "Quer ver alguma funcionando ao vivo?",
                  "Vous voulez en voir une en action ?",
                )}
              </p>
              <p className="mt-1 text-muted-foreground">
                {t(
                  "Le hacemos una demostración con su equipo, enfocada en su operación y sin compromiso.",
                  "We run a live walkthrough tailored to your team and operations, no strings attached.",
                  "Fazemos uma demonstração ao vivo com sua equipe, focada na sua operação e sem compromisso.",
                  "Nous organisons une démonstration en direct adaptée à votre équipe et vos processus, sans engagement.",
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openContact(
                  "agendar",
                  t(
                    "Demostración de las plataformas de Cerebiia",
                    "Cerebiia platforms demo",
                    "Demonstração das plataformas Cerebiia",
                    "Démo des plateformes Cerebiia",
                  ),
                )
              }
              className="btn-solid group inline-flex shrink-0 items-center gap-2 rounded-xl px-6 py-3 text-[15px] font-semibold"
            >
              <span>
                {t("Agendar una demo", "Book a demo", "Agendar uma demo", "Réserver une démo")}
              </span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </button>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
