import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { domAnimation, LazyMotion } from "framer-motion";
import { lazy, Suspense, useEffect, type ReactNode } from "react";

const ContactModal = lazy(() =>
  import("@/components/site/ContactModal").then((m) => ({ default: m.ContactModal })),
);
const Toaster = lazy(() =>
  import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })),
);

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  const { t } = useI18n();
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 35%, color-mix(in oklab, var(--brand-cyan) 12%, transparent), transparent 70%)",
        }}
        aria-hidden
      />
      <div className="cb-surface-card relative max-w-md overflow-hidden p-8 text-center sm:p-10">
        <div className="signal-line-x absolute inset-x-0 top-0 h-[2px] opacity-85" aria-hidden />
        <img src="/logo.png" alt="Cerebiia S.A.S" className="mx-auto h-10 w-auto" />
        <h1 className="display-wide brand-gradient-text mt-4 text-7xl font-extrabold">404</h1>
        <h2 className="display-wide mt-3 text-xl font-bold text-foreground">
          {t("Página no encontrada", "Page not found", "Página não encontrada", "Page introuvable")}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {t(
            "La página que busca no existe o fue movida.",
            "The page you're looking for doesn't exist or was moved.",
            "A página que você procura não existe ou foi movida.",
            "La page que vous recherchez n'existe pas ou a été déplacée.",
          )}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="btn-solid inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            {t("Volver al inicio", "Back to home", "Voltar ao início", "Retour à l'accueil")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    const normalized = error instanceof Error ? error : new Error(String(error));
    reportLovableError(normalized, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="cb-surface-card relative max-w-md overflow-hidden p-8 text-center sm:p-10">
        <div className="signal-line-x absolute inset-x-0 top-0 h-[2px] opacity-85" aria-hidden />
        <img src="/logo.png" alt="Cerebiia S.A.S" className="mx-auto h-10 w-auto" />
        <h1 className="display-wide mt-4 text-xl font-bold tracking-tight text-foreground">
          Esta página no cargó
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Algo falló de nuestro lado. Puede intentar de nuevo o volver al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-solid inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Intentar de nuevo
          </button>
          <a
            href="/"
            className="btn-outline inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium text-foreground"
          >
            Ir al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#fafbfe", media: "(prefers-color-scheme: light)" },
      { name: "theme-color", content: "#0d0f22", media: "(prefers-color-scheme: dark)" },
      { name: "author", content: "Cerebiia S.A.S" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "geo.region", content: "CO-NSA" },
      { name: "geo.placename", content: "Cúcuta, Norte de Santander, Colombia" },
      { property: "og:site_name", content: "Cerebiia S.A.S" },
      { property: "og:locale", content: "es_CO" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://cerebiia.com/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Cerebiia S.A.S — Desarrollo de software a la medida en Cúcuta y Colombia" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://cerebiia.com/og-image.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preload", as: "image", href: "/logo.png" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,200..900&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["Organization", "ProfessionalService"],
              "@id": "https://cerebiia.com/#organization",
              name: "Cerebiia S.A.S",
              alternateName: "Cerebiia",
              url: "https://cerebiia.com",
              logo: "https://cerebiia.com/logo.png",
              image: "https://cerebiia.com/og-image.png",
              description:
                "Empresa de desarrollo de software a la medida en Cúcuta, Norte de Santander y Colombia. Plataformas web, apps móviles, integraciones ERP/CRM, inteligencia artificial aplicada y software SaaS propio.",
              email: "contacto@cerebiia.com",
              telephone: "+57 320 957 6723",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Cúcuta",
                addressRegion: "Norte de Santander",
                addressCountry: "CO",
              },
              areaServed: [
                { "@type": "City", name: "Cúcuta" },
                { "@type": "AdministrativeArea", name: "Norte de Santander" },
                { "@type": "Country", name: "Colombia" },
                "LATAM",
                "US",
              ],
              knowsAbout: [
                "Desarrollo de software a la medida",
                "Desarrollo web empresarial",
                "Aplicaciones móviles iOS y Android",
                "Integraciones ERP y CRM",
                "Inteligencia artificial aplicada",
                "Software SaaS",
              ],
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+57-320-957-6723",
                  email: "contacto@cerebiia.com",
                  contactType: "sales",
                  areaServed: ["CO", "US"],
                  availableLanguage: ["Spanish", "English", "Portuguese", "French"],
                },
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://cerebiia.com/#website",
              url: "https://cerebiia.com",
              name: "Cerebiia S.A.S",
              inLanguage: "es-CO",
              publisher: { "@id": "https://cerebiia.com/#organization" },
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const themeScript = `(function(){try{var t=localStorage.getItem('cerebiia-theme');var d=t!=='light';document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}try{var h=document.documentElement;h.classList.add('cb-reveal');if(location.pathname!=='/'||sessionStorage.getItem('cb-intro')){h.classList.add('cb-skip-intro');}sessionStorage.setItem('cb-intro','1');}catch(e){document.documentElement.classList.add('cb-skip-intro');}})();`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CO" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}


function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LazyMotion features={domAnimation}>
        <I18nProvider>
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
          <WhatsAppButton />
          <Suspense fallback={null}>
            <ContactModal />
            <Toaster />
          </Suspense>
        </I18nProvider>
      </LazyMotion>
    </QueryClientProvider>
  );
}
