import { openContact } from "@/components/site/contactModalStore";
import { LangToggle } from "@/components/site/LangToggle";
import { useI18n } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/site/ThemeToggle";

const NAV = [
  { to: "/", label: { es: "Inicio", en: "Home", pt: "Início", fr: "Accueil" } },
  { to: "/", hash: "productos", label: { es: "Productos", en: "Products", pt: "Produtos", fr: "Produits" } },
  { to: "/servicios", label: { es: "Servicios", en: "Services", pt: "Serviços", fr: "Services" } },
] as const;

export function SiteHeader() {
  const { t, pick } = useI18n();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Se esconde al bajar y vuelve al subir. Acumula el recorrido en cada
  // dirección para no parpadear con movimientos pequeños de la rueda.
  useEffect(() => {
    let lastY = window.scrollY;
    let travel = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      const delta = y - lastY;
      lastY = y;
      if (delta !== 0 && Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 120) setHidden(false);
      else if (travel > 56) setHidden(true);
      else if (travel < -28) setHidden(false);
      setScrolled(y > 16);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }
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

  const isHidden = hidden && !open;
  const floating = scrolled || open;

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg focus:outline-none"
      >
        {t("Saltar al contenido", "Skip to content", "Ir para o conteúdo", "Aller au contenu")}
      </a>
      {/* Reserva el alto de la barra: el header es fijo y no empuja el contenido */}
      <div className="h-[4.5rem]" aria-hidden />
      <header
        className="pointer-events-none fixed inset-x-0 top-0 z-50"
        onFocusCapture={() => setHidden(false)}
      >
        {/* Al esconderse sale suave hacia arriba; al volver se asienta limpio */}
        <div
          className={`transition-[translate,opacity] motion-reduce:transition-none ${
            isHidden
              ? "-translate-y-full opacity-0 duration-300 ease-[cubic-bezier(0.7,0,0.84,0)]"
              : "translate-y-0 opacity-100 duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          }`}
        >
          <div
            className={`${isHidden ? "pointer-events-none" : "pointer-events-auto"} relative border-b transition-[background-color,border-color,box-shadow] duration-300 ${
              floating
                ? "border-border/80 bg-background/88 shadow-[0_6px_24px_-16px_rgb(15_23_42/0.12)] backdrop-blur-xl backdrop-saturate-150 dark:bg-background/85 dark:shadow-[0_10px_30px_-18px_rgb(0_0_0/0.6)]"
                : "border-transparent bg-transparent"
            }`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-5">
              <div
                className={`cb-fade flex items-center justify-between gap-2 transition-[height] duration-300 sm:gap-6 ${
                  floating ? "h-16" : "h-[4.5rem]"
                }`}
              >
                <Link
                  to="/"
                  className="group flex shrink-0 items-center gap-2 sm:gap-2.5"
                  aria-label="Cerebiia inicio"
                >
                  <img
                    src="/logo.png"
                    alt="Cerebiia S.A.S"
                    className="h-7 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-8"
                    fetchPriority="high"
                  />
                  <span className="display-wide text-base font-bold tracking-[0.06em] text-foreground sm:text-lg">
                    CEREBIIA
                  </span>
                </Link>

                <nav
                  className="hidden items-center gap-1 md:flex"
                  aria-label={t("Navegación principal", "Main navigation", "Navegação principal", "Navigation principale")}
                >
                  {NAV.map((item) => (
                    <Link
                      key={item.label.es}
                      to={item.to}
                      {...("hash" in item ? { hash: item.hash } : {})}
                      className="relative rounded-lg px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
                      activeProps={{ className: "text-foreground font-medium bg-secondary/80" }}
                      activeOptions={{ exact: item.to === "/", includeHash: item.to === "/" }}
                    >
                      {pick(item.label)}
                    </Link>
                  ))}
                </nav>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  <LangToggle />
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={() => openContact("cotizar")}
                    className="btn-solid group hidden h-9 items-center gap-1.5 rounded-lg px-4 text-sm font-semibold md:inline-flex"
                  >
                    <span>{t("Cotizar mi proyecto", "Request a quote", "Orçar meu projeto", "Demander un devis")}</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpen((value) => !value)}
                    aria-label={
                      open
                        ? t("Cerrar menú", "Close menu", "Fechar menu", "Fermer le menu")
                        : t("Abrir menú", "Open menu", "Abrir menu", "Ouvrir le menu")
                    }
                    aria-expanded={open}
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-secondary md:hidden"
                  >
                    {open ? (
                      <X className="size-4.5" aria-hidden />
                    ) : (
                      <Menu className="size-4.5" aria-hidden />
                    )}
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {open ? (
                  <m.nav
                    key="mobile-nav"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.2, 0.7, 0.1, 1] }}
                    className="overflow-hidden border-t border-border/60 md:hidden"
                    aria-label={t("Menú móvil", "Mobile menu", "Menu móvel", "Menu mobile")}
                  >
                    <div className="flex flex-col gap-1 py-3">
                      {NAV.map((item) => (
                        <Link
                          key={item.label.es}
                          to={item.to}
                          {...("hash" in item ? { hash: item.hash } : {})}
                          onClick={() => setOpen(false)}
                          className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                          activeProps={{ className: "text-foreground font-medium bg-secondary" }}
                          activeOptions={{ exact: item.to === "/", includeHash: item.to === "/" }}
                        >
                          {pick(item.label)}
                        </Link>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          openContact("cotizar");
                        }}
                        className="btn-solid mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
                      >
                        <span>{t("Cotizar mi proyecto", "Request a quote", "Orçar meu projeto", "Demander un devis")}</span>
                        <ArrowRight className="size-3.5" aria-hidden />
                      </button>
                    </div>
                  </m.nav>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Avance de lectura limpio de borde a borde */}
            <span
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden transition-opacity duration-300 ${
                floating ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden
            >
              <span
                ref={progressRef}
                className="signal-line-x block h-full origin-left"
                style={{ transform: "scaleX(0)" }}
              />
            </span>
          </div>
        </div>
      </header>
    </>
  );
}
