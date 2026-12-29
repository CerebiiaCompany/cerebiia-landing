import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { CHANNELS, PROJECT_TYPES, TIME_SLOTS } from "@/lib/estimate";

export type Lang = "es" | "en" | "pt" | "fr";

export const LANGUAGES: { code: Lang; label: string; short: string; htmlLang: string }[] = [
  { code: "es", label: "Español", short: "ES", htmlLang: "es-CO" },
  { code: "en", label: "English", short: "EN", htmlLang: "en" },
  { code: "pt", label: "Português", short: "PT", htmlLang: "pt-BR" },
  { code: "fr", label: "Français", short: "FR", htmlLang: "fr" },
];

const STORAGE_KEY = "cerebiia-lang";

type I18nContextValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  /** Selecciona el texto para el idioma activo (es, en, pt, fr). */
  t: <T>(es: T, en: T, pt?: T, fr?: T) => T;
  /** Selecciona desde un objeto completo por idioma. */
  pick: <T>(map: Record<Lang, T>) => T;
};

const I18nContext = createContext<I18nContextValue>({
  lang: "es",
  setLang: () => {},
  t: (es) => es,
  pick: (map) => map.es,
});

function isLang(value: string | null): value is Lang {
  return value === "es" || value === "en" || value === "pt" || value === "fr";
}

const TITLES: Record<Lang, string> = {
  es: "Cerebiia S.A.S — Desarrollo de software a la medida en Cúcuta y Colombia",
  en: "Cerebiia S.A.S — Custom Software Engineering in Colombia",
  pt: "Cerebiia S.A.S — Engenharia de Software sob Medida",
  fr: "Cerebiia S.A.S — Ingénierie Logicielle Sur Mesure",
};

function applyLang(lang: Lang) {
  const entry = LANGUAGES.find((l) => l.code === lang);
  document.documentElement.lang = entry?.htmlLang ?? "es-CO";
  if (location.pathname === "/") {
    document.title = TITLES[lang];
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (isLang(stored)) {
        setLangState(stored);
        applyLang(stored);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    applyLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      t: (es, en, pt, fr) => {
        if (lang === "en") return en;
        if (lang === "pt") return pt ?? en;
        if (lang === "fr") return fr ?? en;
        return es;
      },
      pick: (map) => map[lang],
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

const PROJECT_TYPE_LABELS: Record<string, Record<Lang, string>> = {
  "web-corporativa": {
    es: "Sitio web corporativo",
    en: "Corporate website",
    pt: "Site corporativo",
    fr: "Site web d'entreprise",
  },
  "software-medida": {
    es: "Software a la medida",
    en: "Custom software",
    pt: "Software sob medida",
    fr: "Logiciel sur mesure",
  },
  ecommerce: {
    es: "Portal de clientes / B2B",
    en: "Client & B2B portal",
    pt: "Portal de clientes / B2B",
    fr: "Portail clients / B2B",
  },
  "app-movil": {
    es: "Aplicación móvil",
    en: "Mobile app",
    pt: "Aplicativo móvel",
    fr: "Application mobile",
  },
  "ia-automatizacion": {
    es: "IA y automatización",
    en: "AI & automation",
    pt: "IA e automação",
    fr: "IA et automatisation",
  },
  integraciones: {
    es: "Integraciones y APIs",
    en: "Integrations & APIs",
    pt: "Integrações e APIs",
    fr: "Intégrations et API",
  },
};

const CHANNEL_LABELS: Record<string, Record<Lang, string>> = {
  video: { es: "Videollamada", en: "Video call", pt: "Videochamada", fr: "Visioconférence" },
  llamada: { es: "Llamada", en: "Phone call", pt: "Ligação", fr: "Appel" },
  whatsapp: { es: "WhatsApp", en: "WhatsApp", pt: "WhatsApp", fr: "WhatsApp" },
  presencial: { es: "Presencial", en: "In person", pt: "Presencial", fr: "En personne" },
};

const TIME_SLOT_LABELS: Record<string, Record<Lang, string>> = {
  "08-10": {
    es: "8:00 a. m. – 10:00 a. m.",
    en: "8:00 – 10:00 AM",
    pt: "08:00 – 10:00",
    fr: "08h00 – 10h00",
  },
  "10-12": {
    es: "10:00 a. m. – 12:00 m.",
    en: "10:00 AM – 12:00 PM",
    pt: "10:00 – 12:00",
    fr: "10h00 – 12h00",
  },
  "14-16": {
    es: "2:00 p. m. – 4:00 p. m.",
    en: "2:00 – 4:00 PM",
    pt: "14:00 – 16:00",
    fr: "14h00 – 16h00",
  },
  "16-18": {
    es: "4:00 p. m. – 6:00 p. m.",
    en: "4:00 – 6:00 PM",
    pt: "16:00 – 18:00",
    fr: "16h00 – 18h00",
  },
};

export function useFormOptions() {
  const { lang } = useI18n();
  return useMemo(
    () => ({
      projectTypes: PROJECT_TYPES.map((o) => ({
        id: o.id,
        label: PROJECT_TYPE_LABELS[o.id]?.[lang] ?? o.label,
      })),
      channels: CHANNELS.map((o) => ({
        id: o.id,
        label: CHANNEL_LABELS[o.id]?.[lang] ?? o.label,
      })),
      timeSlots: TIME_SLOTS.map((o) => ({
        id: o.id,
        label: TIME_SLOT_LABELS[o.id]?.[lang] ?? o.label,
      })),
    }),
    [lang],
  );
}
