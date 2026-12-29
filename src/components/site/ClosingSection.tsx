import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
} from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/contact";
import { CHANNELS, PROJECT_TYPES, TIME_SLOTS } from "@/lib/estimate";
import {
  checkFormGuard,
  guardErrorMessage,
  recordFormSubmission,
  useFormCooldown,
} from "@/lib/formGuard";
import { submitAppointment } from "@/lib/leads.functions";
import { appointmentSchema } from "@/lib/leads.schemas";
import { sendToWeb3Forms, submitEverywhere } from "@/lib/web3forms";
import { Chips, Field } from "@/components/site/formFields";
import { fieldClass } from "@/components/site/formStyles";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { translateValidationError, useSendQuote } from "@/components/site/useSendQuote";
import { useFormOptions, useI18n, type Lang } from "@/lib/i18n";

/**
 * Cierre: formulario directo con dos modos en el mismo bloque (cotizar un
 * proyecto o agendar una sesión) y, a la izquierda, qué recibe el cliente al
 * escribirnos junto con los canales directos.
 */

type Mode = "cotizar" | "agendar";

const EMPTY = { fullName: "", email: "", phone: "", company: "" };

const WHAT_YOU_GET: { step: string; text: Record<Lang, string> }[] = [
  {
    step: "01",
    text: {
      es: "Revisión directa de su caso por un líder técnico",
      en: "Direct review of your case by a technical lead",
      pt: "Análise direta do seu caso por um líder técnico",
      fr: "Analyse directe de votre besoin par un responsable technique",
    },
  },
  {
    step: "02",
    text: {
      es: "Rango estimado de inversión y tiempo en menos de 24 h hábiles",
      en: "Estimated investment and timeline within 24 business hours",
      pt: "Faixa estimada de investimento e prazo em menos de 24h úteis",
      fr: "Fourchette budgétaire et délais estimés sous 24 h ouvrées",
    },
  },
  {
    step: "03",
    text: {
      es: "Ruta sugerida para lanzar una primera versión funcional",
      en: "Suggested roadmap to ship a first working release",
      pt: "Rota sugerida para lançar uma primeira versão funcional",
      fr: "Feuille de route proposée pour lancer une première version fonctionnelle",
    },
  },
];

function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function ClosingSection() {
  const { t, pick } = useI18n();
  const [mode, setMode] = useState<Mode>("cotizar");
  const [copied, setCopied] = useState(false);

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
    <section className="relative overflow-x-clip border-t border-border/80">
      {/* Plano luminoso sutil que hace eco del Hero sin oscurecer la sección */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 14%, black 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 14%, black 88%, transparent 100%)",
        }}
        aria-hidden
      >
        <div
          className="cb-hero-plane absolute -top-12 right-[-6%] hidden h-[112%] w-[56%] -skew-x-[12deg] rounded-bl-[3.5rem] lg:block"
          style={{ opacity: 0.55 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 60% at 74% 48%, color-mix(in oklab, var(--brand-cyan) 9%, transparent), transparent 72%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-20 md:py-28">
        <div className="grid gap-6 sm:gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Columna izquierda: compacta en móvil, editorial completa en escritorio */}
          <div className="flex flex-col gap-6 sm:gap-9 lg:col-span-5">
            <div className="text-center lg:text-left">
              <h2 className="display-wide text-[1.85rem] leading-[1.06] font-extrabold tracking-tight sm:text-4xl md:text-[3.1rem]">
                {t(
                  "Cuéntenos qué necesita su empresa",
                  "Tell us what your business needs",
                  "Conte o que sua empresa precisa",
                  "Parlez-nous de votre besoin",
                )}
                <span className="text-brand-cyan">.</span>
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg lg:mx-0">
                {t(
                  "Escriba su idea o agende una sesión corta. Sin formularios interminables ni intermediarios.",
                  "Share your idea or book a short session. No endless forms and no middlemen.",
                  "Compartilhe sua ideia ou agende uma conversa rápida. Sem formulários longos nem intermediários.",
                  "Décrivez votre idée ou réservez une courte session. Sans formulaires interminables ni intermédiaires.",
                )}
              </p>

              {/* Qué recibe el cliente al escribir (oculto en móvil para llevar directo al formulario) */}
              <ol className="mt-8 hidden space-y-4 border-t border-border/80 pt-7 text-left sm:block">
                {WHAT_YOU_GET.map((item) => (
                  <li key={item.step} className="flex items-start gap-3.5 text-[15px] leading-snug">
                    <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-cyan/10 font-mono text-[11px] font-bold text-brand-cyan tabular-nums">
                      {item.step}
                    </span>
                    <span className="text-foreground/85">{pick(item.text)}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Canales directos (en móvil compactos en 2 columnas) */}
            <div className="hidden lg:block">
              <h3 className="text-xs font-semibold text-muted-foreground">
                {t(
                  "¿Prefiere un canal directo?",
                  "Prefer a direct channel?",
                  "Prefere um canal direto?",
                  "Vous préférez un contact direct ?",
                )}
              </h3>
              <div className="mt-3 space-y-2.5">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-card/90 px-4 py-3.5 shadow-[0_1px_2px_rgba(12,18,48,0.03)] transition-all hover:border-brand-cyan/45 hover:bg-card hover:shadow-sm"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-cyan transition-colors group-hover:bg-brand-cyan/15">
                      <MessageCircle className="size-4" aria-hidden />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs text-muted-foreground">WhatsApp</span>
                      <span className="text-sm font-semibold text-foreground">
                        {WHATSAPP_DISPLAY}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-cyan"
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

                <div className="group flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card/90 px-4 py-3.5 shadow-[0_1px_2px_rgba(12,18,48,0.03)] transition-all hover:border-brand-cyan/45 hover:bg-card hover:shadow-sm">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex min-w-0 items-center gap-3"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-cyan transition-colors group-hover:bg-brand-cyan/15">
                      <Mail className="size-4" aria-hidden />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="text-xs text-muted-foreground">
                        {t("Correo", "Email", "E-mail", "E-mail")}
                      </span>
                      <span className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-brand-cyan">
                        {CONTACT_EMAIL}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={t("Copiar correo", "Copy email", "Copiar e-mail", "Copier l'e-mail")}
                    title={t("Copiar correo", "Copy email", "Copiar e-mail", "Copier l'e-mail")}
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-background text-muted-foreground transition-colors hover:border-brand-cyan/60 hover:text-foreground"
                  >
                    {copied ? (
                      <Check className="size-3.5 text-brand-cyan" aria-hidden />
                    ) : (
                      <Copy className="size-3.5" aria-hidden />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha: tarjeta flotante con selector equilibrado */}
          <SpotlightCard
            spotlightSize={480}
            className="cb-surface-card overflow-hidden rounded-3xl lg:col-span-7"
          >
            <div className="signal-line-x h-[2px] w-full opacity-85" aria-hidden />
            <div className="relative z-[2] p-4 sm:p-8 lg:p-10">
              {/* Selector de modo a ancho completo */}
              <div className="mb-5 sm:mb-7">
                <div
                  role="tablist"
                  aria-label={t(
                    "Cómo desea iniciar",
                    "How would you like to start",
                    "Como deseja começar",
                    "Comment souhaitez-vous commencer",
                  )}
                  className="grid w-full grid-cols-2 gap-1 rounded-xl border border-border/80 bg-secondary/55 p-1"
                >
                  {(
                    [
                      {
                        id: "cotizar",
                        label: t("Cotizar proyecto", "Request quote", "Orçar projeto", "Demander un devis"),
                        icon: Calculator,
                      },
                      {
                        id: "agendar",
                        label: t("Agendar sesión", "Book session", "Agendar sessão", "Réserver une session"),
                        icon: CalendarDays,
                      },
                    ] as const
                  ).map((tab) => {
                    const active = mode === tab.id;
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setMode(tab.id)}
                        className={`relative inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2.5 text-xs font-semibold transition-colors sm:gap-2 sm:px-4 sm:text-sm ${
                          active
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="closing-mode-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-card shadow-xs ring-1 ring-border/60"
                            aria-hidden
                          />
                        ) : null}
                        <Icon
                          className={`relative z-[1] size-4 ${
                            active ? "text-brand-cyan" : ""
                          }`}
                          aria-hidden
                        />
                        <span className="relative z-[1] whitespace-nowrap">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.2, 0.7, 0.1, 1] }}
                >
                  {mode === "cotizar" ? <QuoteForm /> : <ScheduleForm />}
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>

          {/* Canales directos debajo del formulario en móvil/tablet (< lg) */}
          <div className="grid grid-cols-2 gap-2.5 lg:hidden">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-border/80 bg-card/90 px-3 py-3 text-xs font-semibold text-foreground shadow-xs transition-colors hover:border-brand-cyan/45"
            >
              <MessageCircle className="size-4 shrink-0 text-brand-cyan" aria-hidden />
              <span className="truncate">WhatsApp</span>
              <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="flex items-center justify-center gap-2 rounded-2xl border border-border/80 bg-card/90 px-3 py-3 text-xs font-semibold text-foreground shadow-xs transition-colors hover:border-brand-cyan/45"
            >
              {copied ? (
                <Check className="size-4 shrink-0 text-brand-cyan" aria-hidden />
              ) : (
                <Mail className="size-4 shrink-0 text-brand-cyan" aria-hidden />
              )}
              <span className="truncate">
                {copied
                  ? t("Correo copiado", "Email copied", "E-mail copiado", "E-mail copié")
                  : t("Copiar correo", "Copy email", "Copiar e-mail", "Copier e-mail")}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuoteForm() {
  const { t } = useI18n();
  const { projectTypes } = useFormOptions();
  const quote = useSendQuote();
  const [contact, setContact] = useState(EMPTY);
  const [projectType, setProjectType] = useState("software-medida");
  const [need, setNeed] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const mountedAt = useRef(Date.now());
  const cooldown = useFormCooldown();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState("");

  const field = (key: keyof typeof EMPTY) => (event: { target: { value: string } }) => {
    if (invalidField === key) setInvalidField(null);
    setContact((prev) => ({ ...prev, [key]: event.target.value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const request = { ...contact, projectType, need };
    const fingerprint = `quote:${contact.email.trim().toLowerCase()}:${need.trim().toLowerCase()}`;
    const blocked = checkFormGuard({
      honeypot,
      mountedAt: mountedAt.current,
      fingerprint,
    });
    if (blocked) {
      if (blocked.kind === "honeypot") {
        // Silenciosamente finge éxito para atrapar bots sin alertarlos
        setSentTo(contact.email || CONTACT_EMAIL);
        return;
      }
      setError(guardErrorMessage(blocked, t));
      return;
    }

    const problem = quote.validateDetailed(request);
    setError(problem?.message ?? "");
    setInvalidField(problem?.field ?? null);
    if (problem) {
      if (problem.field) {
        event.currentTarget.querySelector<HTMLElement>(`[name="${problem.field}"]`)?.focus();
      }
      return;
    }

    setSending(true);
    try {
      const targetEmail = await quote.send(request);
      recordFormSubmission(fingerprint);
      setSentTo(targetEmail);
      setContact(EMPTY);
      setNeed("");
    } catch {
      setError(
        t(
          "No pudimos enviar su solicitud. Intente de nuevo o escríbanos por WhatsApp.",
          "We couldn't send your request. Please try again or reach out on WhatsApp.",
          "Não foi possível enviar sua solicitação. Tente novamente ou fale conosco pelo WhatsApp.",
          "Impossible d'envoyer votre demande. Veuillez réessayer ou nous écrire sur WhatsApp.",
        ),
      );
    } finally {
      setSending(false);
    }
  }

  if (sentTo) {
    return (
      <SuccessState
        title={t("Solicitud enviada", "Request sent", "Solicitação enviada", "Demande envoyée")}
        message={t(
          "Revisamos su caso y le escribimos a ",
          "We'll review your case and email ",
          "Vamos analisar seu caso e escrever para ",
          "Nous étudions votre besoin et vous écrirons à ",
        )}
        email={sentTo}
        actionLabel={t(
          "Enviar otra solicitud",
          "Send another request",
          "Enviar outra solicitação",
          "Envoyer une autre demande",
        )}
        onReset={() => setSentTo("")}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
      <HoneypotField value={honeypot} onChange={setHoneypot} />
      <Chips
        label={t("¿Qué necesita?", "What do you need?", "Do que você precisa?", "De quoi avez-vous besoin ?")}
        options={projectTypes}
        value={projectType}
        onChange={setProjectType}
      />
      <Field label={t("Cuéntenos en pocas palabras", "Tell us briefly", "Conte em poucas palavras", "Expliquez-nous brièvement")}>
        <textarea
          name="need"
          value={need}
          onChange={(event) => {
            if (invalidField === "need") setInvalidField(null);
            setNeed(event.target.value);
          }}
          rows={2}
          maxLength={2000}
          aria-invalid={invalidField === "need"}
          placeholder={t(
            "Ej.: queremos dejar de manejar los pedidos en Excel y WhatsApp.",
            "E.g. We want to replace Excel and WhatsApp for managing orders.",
            "Ex.: queremos parar de controlar pedidos no Excel e no WhatsApp.",
            "Ex. : nous voulons remplacer Excel et WhatsApp pour gérer nos commandes.",
          )}
          className={fieldClass(invalidField === "need", "resize-none sm:min-h-[5.5rem]")}
        />
      </Field>
      <ContactInputs contact={contact} onField={field} invalidField={invalidField} />

      {error ? (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <SubmitBlock
        sending={sending}
        cooldown={cooldown}
        label={t(
          "Enviar solicitud de cotización",
          "Send quote request",
          "Enviar pedido de orçamento",
          "Envoyer la demande de devis",
        )}
      />
    </form>
  );
}

function ScheduleForm() {
  const { t } = useI18n();
  const { channels, timeSlots } = useFormOptions();
  const saveAppointment = useServerFn(submitAppointment);
  const [contact, setContact] = useState(EMPTY);
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(TIME_SLOTS[0]?.id ?? "08-10");
  const [channel, setChannel] = useState("video");
  const [honeypot, setHoneypot] = useState("");
  const mountedAt = useRef(Date.now());
  const cooldown = useFormCooldown();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState("");

  const field = (key: keyof typeof EMPTY) => (event: { target: { value: string } }) => {
    if (invalidField === key) setInvalidField(null);
    setContact((prev) => ({ ...prev, [key]: event.target.value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setError("");
    setInvalidField(null);

    const fingerprint = `appt:${contact.email.trim().toLowerCase()}:${date}:${topic.trim().toLowerCase()}`;
    const blocked = checkFormGuard({
      honeypot,
      mountedAt: mountedAt.current,
      fingerprint,
    });
    if (blocked) {
      if (blocked.kind === "honeypot") {
        setSentTo(contact.email || CONTACT_EMAIL);
        return;
      }
      setError(guardErrorMessage(blocked, t));
      return;
    }

    const parsed = appointmentSchema.safeParse({
      ...contact,
      preferredDate: date,
      timeSlot: slot,
      channel,
      topic,
      notes: "",
      botcheck: honeypot,
    });
    if (!parsed.success) {
      const badField = String(parsed.error.issues[0]?.path[0] ?? "");
      setError(translateValidationError(parsed.error.issues[0]?.path[0], t));
      setInvalidField(badField || null);
      if (badField) {
        event.currentTarget.querySelector<HTMLElement>(`[name="${badField}"]`)?.focus();
      }
      return;
    }

    const data = parsed.data;
    setSending(true);
    try {
      await submitEverywhere(
        () => saveAppointment({ data }),
        () =>
          sendToWeb3Forms({
            subject: `Nueva cita: ${data.fullName}, ${data.preferredDate}`,
            name: data.fullName,
            email: data.email,
            Empresa: data.company || "-",
            Teléfono: data.phone || "-",
            Fecha: data.preferredDate,
            Franja: TIME_SLOTS.find((item) => item.id === data.timeSlot)?.label ?? data.timeSlot,
            Canal: CHANNELS.find((item) => item.id === data.channel)?.label ?? data.channel,
            Tema: data.topic,
          }),
        "No pudimos agendar su sesión.",
      );
      recordFormSubmission(fingerprint);
      setSentTo(data.email);
      setContact(EMPTY);
      setTopic("");
      setDate("");
    } catch {
      setError(
        t(
          "No pudimos agendar su sesión. Intente de nuevo o escríbanos por WhatsApp.",
          "We couldn't schedule your session. Please try again or reach out on WhatsApp.",
          "Não foi possível agendar sua sessão. Tente novamente ou fale pelo WhatsApp.",
          "Impossible de réserver votre session. Veuillez réessayer ou nous écrire sur WhatsApp.",
        ),
      );
    } finally {
      setSending(false);
    }
  }

  if (sentTo) {
    return (
      <SuccessState
        title={t("Sesión solicitada", "Session requested", "Sessão solicitada", "Session demandée")}
        message={t(
          "Le confirmamos la fecha y la hora en ",
          "We'll confirm the date and time at ",
          "Confirmaremos a data e o horário em ",
          "Nous vous confirmerons la date et l'heure à ",
        )}
        email={sentTo}
        actionLabel={t("Agendar otra sesión", "Book another session", "Agendar outra sessão", "Réserver une autre session")}
        onReset={() => setSentTo("")}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <HoneypotField value={honeypot} onChange={setHoneypot} />
      <Field label={t("Tema de la sesión", "Session topic", "Tema da sessão", "Sujet de la session")}>
        <input
          name="topic"
          value={topic}
          onChange={(event) => {
            if (invalidField === "topic") setInvalidField(null);
            setTopic(event.target.value);
          }}
          maxLength={300}
          aria-invalid={invalidField === "topic"}
          placeholder={t(
            "Ej.: automatizar la operación de pedidos o inventario",
            "E.g. Automate order management or inventory operations",
            "Ex.: automatizar pedidos ou controle de estoque",
            "Ex. : automatiser la gestion des commandes ou des stocks",
          )}
          className={fieldClass(invalidField === "topic")}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-[11.5rem_1fr]">
        <Field label={t("Fecha", "Date", "Data", "Date")}>
          <input
            name="preferredDate"
            type="date"
            min={tomorrow()}
            value={date}
            onChange={(event) => {
              if (invalidField === "preferredDate") setInvalidField(null);
              setDate(event.target.value);
            }}
            aria-invalid={invalidField === "preferredDate"}
            className={fieldClass(invalidField === "preferredDate")}
          />
        </Field>
        <Chips
          label={t("Canal", "Channel", "Canal", "Canal")}
          options={channels}
          value={channel}
          onChange={setChannel}
        />
      </div>
      <Chips
        label={t("Franja horaria", "Time slot", "Horário", "Créneau horaire")}
        options={timeSlots}
        value={slot}
        onChange={setSlot}
      />
      <ContactInputs contact={contact} onField={field} invalidField={invalidField} />

      {error ? (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <SubmitBlock
        sending={sending}
        cooldown={cooldown}
        label={t("Solicitar la sesión", "Request session", "Solicitar sessão", "Demander la session")}
      />
    </form>
  );
}

function ContactInputs({
  contact,
  onField,
  invalidField,
}: {
  contact: typeof EMPTY;
  onField: (key: keyof typeof EMPTY) => (event: { target: { value: string } }) => void;
  invalidField: string | null;
}) {
  const { t } = useI18n();
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      <Field label={t("Nombre", "Name", "Nome", "Nom")}>
        <input
          name="fullName"
          value={contact.fullName}
          onChange={onField("fullName")}
          autoComplete="name"
          aria-invalid={invalidField === "fullName"}
          placeholder={t("Laura Gómez", "Alex Rivera", "Lucas Silva", "Camille Laurent")}
          className={fieldClass(invalidField === "fullName")}
        />
      </Field>
      <Field label={t("Correo", "Email", "E-mail", "E-mail")}>
        <input
          name="email"
          type="email"
          value={contact.email}
          onChange={onField("email")}
          autoComplete="email"
          aria-invalid={invalidField === "email"}
          placeholder={t("laura@empresa.com", "alex@company.com", "lucas@empresa.com.br", "camille@entreprise.fr")}
          className={fieldClass(invalidField === "email")}
        />
      </Field>
      <Field label={t("WhatsApp o teléfono", "WhatsApp or phone", "WhatsApp ou telefone", "WhatsApp ou téléphone")} optional>
        <input
          name="phone"
          type="tel"
          value={contact.phone}
          onChange={onField("phone")}
          autoComplete="tel"
          placeholder="+57 300 000 0000"
          className={fieldClass(false)}
        />
      </Field>
      <Field label={t("Empresa", "Company", "Empresa", "Entreprise")} optional>
        <input
          name="company"
          value={contact.company}
          onChange={onField("company")}
          autoComplete="organization"
          placeholder={t("Nombre de su empresa", "Your company name", "Nome da sua empresa", "Nom de votre entreprise")}
          className={fieldClass(false)}
        />
      </Field>
    </div>
  );
}

function HoneypotField({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
    >
      <label>
        Website
        <input
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}

function SubmitBlock({
  sending,
  cooldown,
  label,
}: {
  sending: boolean;
  cooldown: number;
  label: string;
}) {
  const { t } = useI18n();
  const disabled = sending || cooldown > 0;
  return (
    <div className="space-y-3 pt-1">
      <button
        type="submit"
        disabled={disabled}
        className="btn-solid group inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold disabled:cursor-not-allowed disabled:opacity-65"
      >
        {sending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
        <span>
          {sending
            ? t("Enviando…", "Sending…", "Enviando…", "Envoi…")
            : cooldown > 0
              ? t(
                  `Espere ${cooldown} s para enviar otra solicitud`,
                  `Wait ${cooldown}s before sending again`,
                  `Aguarde ${cooldown}s para enviar novamente`,
                  `Patientez ${cooldown} s avant un nouvel envoi`,
                )
              : label}
        </span>
        {!disabled ? (
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden
          />
        ) : null}
      </button>
      <p className="text-center text-xs text-muted-foreground">
        {t(
          "Sin compromiso · Su información se trata bajo nuestra ",
          "No commitment · Handled under our ",
          "Sem compromisso · Tratado sob nossa ",
          "Sans engagement · Traité selon notre ",
        )}
        <Link
          to="/privacidad"
          className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-brand-cyan"
        >
          {t(
            "política de privacidad",
            "privacy policy",
            "política de privacidade",
            "politique de confidentialité",
          )}
        </Link>
        .
      </p>
    </div>
  );
}

function SuccessState({
  title,
  message,
  email,
  actionLabel,
  onReset,
}: {
  title: string;
  message: string;
  email: string;
  actionLabel: string;
  onReset: () => void;
}) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.2, 0.7, 0.1, 1] }}
      className="flex h-full min-h-80 flex-col items-center justify-center text-center"
    >
      <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-cyan/12 text-brand-cyan">
        <CheckCircle2 className="size-8" aria-hidden />
      </span>
      <h3 className="display-wide mt-4 text-2xl font-bold">{title}</h3>
      <p className="mt-2 max-w-sm text-muted-foreground">
        {message}
        <span className="font-medium text-foreground">{email}</span>.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="btn-outline mt-7 rounded-xl px-6 py-3 text-[15px] font-semibold"
      >
        {actionLabel}
      </button>
    </motion.div>
  );
}
