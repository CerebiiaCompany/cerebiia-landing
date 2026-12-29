import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/contact";
import { openContact } from "@/components/site/contactModalStore";
import { useI18n } from "@/lib/i18n";
import { PRODUCTS } from "@/lib/products";

export function SiteFooter() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-border/80 bg-card/60">
      <div className="signal-line-x h-[2px] w-full opacity-75" aria-hidden />

      {/* Resplandor arquitectónico muy sutil coherente con el Hero */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 80% at 12% 0%, color-mix(in oklab, var(--brand-cyan) 6%, transparent), transparent 65%), radial-gradient(40% 75% at 88% 100%, color-mix(in oklab, var(--brand-violet) 6%, transparent), transparent 65%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-5">
        {/* Grid principal de 4 bloques equilibrados */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:py-16 md:py-20 lg:grid-cols-12 lg:gap-10">
          {/* Bloque 1: Marca y llamado a la acción */}
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img src="/logo.png" alt="Cerebiia S.A.S" className="h-9 w-auto" />
              <span className="display-wide text-lg font-bold tracking-[0.06em] text-foreground">
                CEREBIIA
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t(
                "Ingeniería de software a la medida y plataformas propias en producción: operación, integraciones e inteligencia artificial aplicada.",
                "Custom software engineering and proprietary platforms in production: operations, integrations, and applied AI.",
                "Engenharia de software sob medida e plataformas próprias em produção: operações, integrações e IA aplicada.",
                "Ingénierie logicielle sur mesure et plateformes propriétaires en production : opérations, intégrations et IA appliquée.",
              )}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openContact("cotizar")}
                className="btn-solid group inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <span>
                  {t("Cotizar proyecto", "Request a quote", "Orçar projeto", "Demander un devis")}
                </span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </button>
              <button
                type="button"
                onClick={() => openContact("agendar")}
                className="btn-outline inline-flex items-center rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                {t("Agendar sesión", "Book session", "Agendar sessão", "Réserver")}
              </button>
            </div>
          </div>

          {/* Bloque 2: Ecosistema de plataformas */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-foreground/90 uppercase">
              {t("Plataformas", "Platforms", "Plataformas", "Plateformes")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href={product.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>{product.name}</span>
                    <ArrowUpRight
                      className="size-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-cyan group-hover:opacity-100"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Bloque 3: Navegación */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-foreground/90 uppercase">
              {t("Compañía", "Company", "Empresa", "Entreprise")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="transition-colors hover:text-foreground">
                  {t("Inicio", "Home", "Início", "Accueil")}
                </Link>
              </li>
              <li>
                <Link to="/" hash="productos" className="transition-colors hover:text-foreground">
                  {t("Productos", "Products", "Produtos", "Produits")}
                </Link>
              </li>
              <li>
                <Link to="/" hash="proyectos" className="transition-colors hover:text-foreground">
                  {t("Proyectos en uso", "Projects in production", "Projetos em uso", "Projets en production")}
                </Link>
              </li>
              <li>
                <Link to="/servicios" className="transition-colors hover:text-foreground">
                  {t("Servicios", "Services", "Serviços", "Services")}
                </Link>
              </li>
              <li>
                <Link to="/privacidad" className="transition-colors hover:text-foreground">
                  {t("Privacidad", "Privacy", "Privacidade", "Confidentialité")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Bloque 4: Contacto directo */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-foreground/90 uppercase">
              {t("Contacto directo", "Direct contact", "Contato direto", "Contact direct")}
            </h3>

            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-border/75 bg-background/75 px-3.5 py-2.5 transition-all hover:border-brand-cyan/45 hover:bg-card"
                >
                  <span className="flex items-center gap-2.5 text-muted-foreground transition-colors group-hover:text-foreground">
                    <MessageCircle className="size-4 shrink-0 text-brand-cyan" aria-hidden />
                    <span className="font-medium text-foreground">{WHATSAPP_DISPLAY}</span>
                  </span>
                  <ArrowUpRight
                    className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-cyan"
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
              </li>

              <li>
                <div className="group flex items-center justify-between gap-2 rounded-xl border border-border/75 bg-background/75 px-3.5 py-2.5 transition-all hover:border-brand-cyan/45 hover:bg-card">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex min-w-0 items-center gap-2.5 text-foreground transition-colors hover:text-brand-cyan"
                  >
                    <Mail className="size-4 shrink-0 text-brand-cyan" aria-hidden />
                    <span className="truncate font-medium">{CONTACT_EMAIL}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={t("Copiar correo", "Copy email", "Copiar e-mail", "Copier l'e-mail")}
                    title={t("Copiar correo", "Copy email", "Copiar e-mail", "Copier l'e-mail")}
                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    {copied ? (
                      <Check className="size-3.5 text-brand-cyan" aria-hidden />
                    ) : (
                      <Copy className="size-3.5" aria-hidden />
                    )}
                  </button>
                </div>
              </li>

              <li className="flex items-center gap-2.5 px-1 pt-1 text-xs text-muted-foreground">
                <MapPin className="size-3.5 shrink-0 text-brand-cyan" aria-hidden />
                <span>
                  {t(
                    "Cúcuta, Colombia · Proyectos en LATAM y EE. UU.",
                    "Cúcuta, Colombia · Projects across LATAM & US",
                    "Cúcuta, Colômbia · Projetos na LATAM e EUA",
                    "Cúcuta, Colombie · Projets en LATAM et aux États-Unis",
                  )}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior legal y regreso arriba */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/70 py-6 text-xs text-muted-foreground sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
            <p>
              © {new Date().getFullYear()} Cerebiia S.A.S.{" "}
              {t(
                "Todos los derechos reservados.",
                "All rights reserved.",
                "Todos os direitos reservados.",
                "Tous droits réservés.",
              )}
            </p>
            <span className="hidden text-border sm:inline" aria-hidden>
              ·
            </span>
            <Link
              to="/privacidad"
              className="transition-colors hover:text-foreground"
            >
              {t(
                "Política de privacidad",
                "Privacy policy",
                "Política de privacidade",
                "Politique de confidentialité",
              )}
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:border-brand-cyan/50 hover:bg-card hover:text-foreground"
          >
            <span>{t("Volver arriba", "Back to top", "Voltar ao topo", "Haut de page")}</span>
            <ArrowUp
              className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-brand-cyan"
              aria-hidden
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
