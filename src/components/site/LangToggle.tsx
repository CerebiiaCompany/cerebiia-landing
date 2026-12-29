import { LANGUAGES, useI18n, type Lang } from "@/lib/i18n";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Banderas SVG nítidas (funcionan en Windows, macOS, Linux y móvil sin depender de emojis). */
function FlagIcon({ code, className = "size-4.5" }: { code: Lang; className?: string }) {
  if (code === "es") {
    // Colombia
    return (
      <svg viewBox="0 0 24 24" className={`${className} shrink-0 overflow-hidden rounded-full ring-1 ring-black/10`} aria-hidden>
        <rect width="24" height="12" y="0" fill="#FCD116" />
        <rect width="24" height="6" y="12" fill="#003893" />
        <rect width="24" height="6" y="18" fill="#CE1126" />
      </svg>
    );
  }
  if (code === "en") {
    // Estados Unidos
    return (
      <svg viewBox="0 0 24 24" className={`${className} shrink-0 overflow-hidden rounded-full ring-1 ring-black/10`} aria-hidden>
        <rect width="24" height="24" fill="#B22234" />
        <rect width="24" height="2.4" y="2.4" fill="#FFFFFF" />
        <rect width="24" height="2.4" y="7.2" fill="#FFFFFF" />
        <rect width="24" height="2.4" y="12" fill="#FFFFFF" />
        <rect width="24" height="2.4" y="16.8" fill="#FFFFFF" />
        <rect width="24" height="2.4" y="21.6" fill="#FFFFFF" />
        <rect width="12" height="12" fill="#3C3B6E" />
        <circle cx="3.2" cy="3.2" r="0.8" fill="#FFFFFF" />
        <circle cx="6.2" cy="3.2" r="0.8" fill="#FFFFFF" />
        <circle cx="9.2" cy="3.2" r="0.8" fill="#FFFFFF" />
        <circle cx="4.7" cy="6" r="0.8" fill="#FFFFFF" />
        <circle cx="7.7" cy="6" r="0.8" fill="#FFFFFF" />
        <circle cx="3.2" cy="8.8" r="0.8" fill="#FFFFFF" />
        <circle cx="6.2" cy="8.8" r="0.8" fill="#FFFFFF" />
        <circle cx="9.2" cy="8.8" r="0.8" fill="#FFFFFF" />
      </svg>
    );
  }
  if (code === "pt") {
    // Brasil
    return (
      <svg viewBox="0 0 24 24" className={`${className} shrink-0 overflow-hidden rounded-full ring-1 ring-black/10`} aria-hidden>
        <rect width="24" height="24" fill="#009C3B" />
        <polygon points="12,3 22,12 12,21 2,12" fill="#FFDF00" />
        <circle cx="12" cy="12" r="4.3" fill="#002776" />
        <path d="M8.1 11.1c2.4-1 5.4-.6 7.8.9" stroke="#FFFFFF" strokeWidth="1" fill="none" />
      </svg>
    );
  }
  // Francia
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0 overflow-hidden rounded-full ring-1 ring-black/10`} aria-hidden>
      <rect width="8" height="24" x="0" fill="#002395" />
      <rect width="8" height="24" x="8" fill="#FFFFFF" />
      <rect width="8" height="24" x="16" fill="#ED2939" />
    </svg>
  );
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]!;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("Cambiar idioma", "Change language", "Alterar idioma", "Changer de langue")}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-card/80 px-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
      >
        <FlagIcon code={current.code} />
        <span className="hidden sm:inline">{current.short}</span>
        <ChevronDown
          className={`size-3.5 text-muted-foreground transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            role="listbox"
            aria-label={t("Idiomas disponibles", "Available languages", "Idiomas disponíveis", "Langues disponibles")}
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.2, 0.7, 0.1, 1] }}
            className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-border bg-card p-1.5 shadow-[0_18px_40px_-16px_rgb(15_23_42/0.2)] dark:shadow-[0_20px_44px_-16px_rgb(0_0_0/0.7)]"
          >
            {LANGUAGES.map((item) => {
              const active = item.code === lang;
              return (
                <li key={item.code} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      setLang(item.code);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition-colors ${
                      active
                        ? "bg-secondary font-semibold text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <FlagIcon code={item.code} />
                      <span>{item.label}</span>
                    </span>
                    {active ? <Check className="size-3.5 text-brand-cyan" aria-hidden /> : null}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
