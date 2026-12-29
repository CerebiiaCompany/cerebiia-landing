import * as Dialog from "@radix-ui/react-dialog";
import { useServerFn } from "@tanstack/react-start";
import { motion } from "framer-motion";
import { Calculator, CalendarDays, CheckCircle2, Loader2, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { submitAppointment } from "@/lib/leads.functions";
import { appointmentSchema } from "@/lib/leads.schemas";
import { CHANNELS, TIME_SLOTS } from "@/lib/estimate";
import {
  checkFormGuard,
  guardErrorMessage,
  recordFormSubmission,
  useFormCooldown,
} from "@/lib/formGuard";
import { useFormOptions, useI18n } from "@/lib/i18n";
import { sendToWeb3Forms, submitEverywhere } from "@/lib/web3forms";
import { CONTACT_EMAIL, whatsappUrl } from "@/lib/contact";
import { Chips, Field } from "@/components/site/formFields";
import { fieldClass } from "@/components/site/formStyles";
import { translateValidationError, useSendQuote } from "@/components/site/useSendQuote";
import {
  closeContact,
  setContactMode,
  useContactModal,
  type ContactMode,
} from "@/components/site/contactModalStore";

/**
 * Formulario corto en un modal: el cliente nos contacta sin salir de la página.
 * Los cotizadores y agendas completos siguen en /cotizar y /agendar.
 */

const EMPTY_CONTACT = { fullName: "", email: "", phone: "", company: "" };

function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function ContactModal() {
  const { t } = useI18n();
  const { projectTypes, channels, timeSlots } = useFormOptions();
  const { open, mode, topic } = useContactModal();
  const quote = useSendQuote();
  const saveAppointment = useServerFn(submitAppointment);

  const [contact, setContact] = useState(EMPTY_CONTACT);
  const [projectType, setProjectType] = useState("software-medida");
  const [need, setNeed] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(TIME_SLOTS[0]?.id ?? "08-10");
  const [channel, setChannel] = useState("video");
  const [subject, setSubject] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const openedAt = useRef(Date.now());
  const cooldown = useFormCooldown();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<{ mode: ContactMode; email: string } | null>(null);

  // Cada apertura empieza limpia; el tema puede venir del botón que la abrió.
  useEffect(() => {
    if (!open) return;
    openedAt.current = Date.now();
    setError("");
    setInvalidField(null);
    setHoneypot("");
    setSentTo(null);
    setSubject(topic);
  }, [open, topic]);

  const field = (key: keyof typeof EMPTY_CONTACT) => (event: { target: { value: string } }) => {
    if (invalidField === key) setInvalidField(null);
    setContact((prev) => ({ ...prev, [key]: event.target.value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setError("");
    setInvalidField(null);

    const fingerprint =
      mode === "cotizar"
        ? `quote:${contact.email.trim().toLowerCase()}:${need.trim().toLowerCase()}`
        : `appt:${contact.email.trim().toLowerCase()}:${date}:${subject.trim().toLowerCase()}`;

    const blocked = checkFormGuard({
      honeypot,
      mountedAt: openedAt.current,
      fingerprint,
    });
    if (blocked) {
      if (blocked.kind === "honeypot") {
        setSentTo({ mode, email: contact.email || CONTACT_EMAIL });
        return;
      }
      setError(guardErrorMessage(blocked, t));
      return;
    }

    if (mode === "cotizar") {
      const request = { ...contact, projectType, need };
      const problem = quote.validateDetailed(request);
      if (problem) {
        setError(problem.message);
        setInvalidField(problem.field);
        if (problem.field) {
          event.currentTarget.querySelector<HTMLElement>(`[name="${problem.field}"]`)?.focus();
        }
        return;
      }
      await track(() => quote.send(request), fingerprint);
      return;
    }

    const parsed = appointmentSchema.safeParse({
      ...contact,
      preferredDate: date,
      timeSlot: slot,
      channel,
      topic: subject,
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
    await track(async () => {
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
        "No pudimos enviar su solicitud.",
      );
      return data.email;
    }, fingerprint);
  }

  /** Ejecuta un envío que devuelve el correo al que se responderá. */
  async function track(submit: () => Promise<string>, fingerprint: string) {
    setSending(true);
    try {
      const email = await submit();
      recordFormSubmission(fingerprint);
      setSentTo({ mode, email });
      setContact(EMPTY_CONTACT);
      setNeed("");
      setSubject("");
    } catch {
      setError(
        t(
          "No pudimos enviar su solicitud. Intente de nuevo o escríbanos por WhatsApp.",
          "We couldn't send your request. Please try again or reach out on WhatsApp.",
          "Não foi possível enviar sua solicitação. Tente novamente ou fale pelo WhatsApp.",
          "Impossible d'envoyer votre demande. Veuillez réessayer ou nous écrire sur WhatsApp.",
        ),
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={(value) => !value && closeContact()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-[oklch(0.12_0.03_265/0.6)] backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-[60] max-h-[92dvh] overflow-y-auto rounded-t-3xl border border-border bg-card shadow-2xl duration-300 data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-8 data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-bottom-4 sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[min(36rem,calc(100vw-2rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:data-[state=open]:slide-in-from-bottom-2 sm:data-[state=open]:zoom-in-[0.97]"
        >
          <div className="signal-line-x h-[2px] w-full sm:rounded-t-3xl" aria-hidden />
          <Dialog.Close
            className="absolute top-4 right-4 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:outline-none"
            aria-label={t("Cerrar", "Close", "Fechar", "Fermer")}
          >
            <X className="size-5" aria-hidden />
          </Dialog.Close>

          {sentTo ? (
            <Success mode={sentTo.mode} email={sentTo.email} />
          ) : (
            <form onSubmit={handleSubmit} className="px-5 pt-6 pb-6 sm:px-8 sm:pt-7" noValidate>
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
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </div>
              <Dialog.Title className="display-wide pr-8 text-2xl font-bold">
                {mode === "cotizar"
                  ? t("Cotice su proyecto", "Request a quote", "Orce seu projeto", "Demandez un devis")
                  : t("Agende una sesión", "Book a session", "Agende uma sessão", "Réservez une session")}
              </Dialog.Title>
              <p className="mt-1.5 text-[15px] text-muted-foreground">
                {mode === "cotizar"
                  ? t(
                      "Le respondemos con un rango de inversión y tiempo.",
                      "We'll reply with an estimated budget and timeline.",
                      "Respondemos com uma faixa de investimento e prazo.",
                      "Nous répondons avec une estimation de budget et de délais.",
                    )
                  : t(
                      "Le confirmamos la cita por correo.",
                      "We'll confirm your appointment by email.",
                      "Confirmamos o agendamento por e-mail.",
                      "Nous vous confirmons le rendez-vous par e-mail.",
                    )}
              </p>

              <div
                role="radiogroup"
                aria-label={t("Qué quiere hacer", "What would you like to do", "O que deseja fazer", "Que souhaitez-vous faire")}
                className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-border/80 bg-secondary/55 p-1"
              >
                {(
                  [
                    ["cotizar", t("Cotizar proyecto", "Request quote", "Orçar projeto", "Demander un devis"), Calculator],
                    ["agendar", t("Agendar sesión", "Book session", "Agendar sessão", "Réserver"), CalendarDays],
                  ] as const
                ).map(([value, label, Icon]) => {
                  const active = mode === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setContactMode(value);
                        setError("");
                        setInvalidField(null);
                      }}
                      className={`relative inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors sm:gap-2 sm:text-sm ${
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="modal-mode-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-card shadow-xs ring-1 ring-border/60"
                          aria-hidden
                        />
                      ) : null}
                      <Icon
                        className={`relative z-[1] size-3.5 sm:size-4 ${active ? "text-brand-cyan" : ""}`}
                        aria-hidden
                      />
                      <span className="relative z-[1] whitespace-nowrap">{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-5">
                {mode === "cotizar" ? (
                  <>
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
                        rows={3}
                        maxLength={2000}
                        aria-invalid={invalidField === "need"}
                        placeholder={t(
                          "Ej.: queremos dejar de manejar los pedidos en Excel y WhatsApp.",
                          "E.g. We want to replace Excel and WhatsApp for managing orders.",
                          "Ex.: queremos parar de controlar pedidos no Excel e no WhatsApp.",
                          "Ex. : nous voulons remplacer Excel et WhatsApp pour nos commandes.",
                        )}
                        className={fieldClass(invalidField === "need", "resize-none")}
                      />
                    </Field>
                  </>
                ) : (
                  <>
                    <Field label={t("Tema de la sesión", "Session topic", "Tema da sessão", "Sujet de la session")}>
                      <input
                        name="topic"
                        value={subject}
                        onChange={(event) => {
                          if (invalidField === "topic") setInvalidField(null);
                          setSubject(event.target.value);
                        }}
                        maxLength={300}
                        aria-invalid={invalidField === "topic"}
                        placeholder={t(
                          "Ej.: digitalizar el control de calidad",
                          "E.g. Digitize quality assurance workflows",
                          "Ex.: digitalizar o controle de qualidade",
                          "Ex. : digitaliser le contrôle qualité",
                        )}
                        className={fieldClass(invalidField === "topic")}
                      />
                    </Field>
                    <div className="grid gap-5 sm:grid-cols-[11rem_1fr]">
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
                  </>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t("Nombre", "Name", "Nome", "Nom")}>
                    <input
                      name="fullName"
                      value={contact.fullName}
                      onChange={field("fullName")}
                      autoComplete="name"
                      aria-invalid={invalidField === "fullName"}
                      className={fieldClass(invalidField === "fullName")}
                    />
                  </Field>
                  <Field label={t("Correo", "Email", "E-mail", "E-mail")}>
                    <input
                      name="email"
                      type="email"
                      value={contact.email}
                      onChange={field("email")}
                      autoComplete="email"
                      aria-invalid={invalidField === "email"}
                      className={fieldClass(invalidField === "email")}
                    />
                  </Field>
                  <Field label={t("WhatsApp o teléfono", "WhatsApp or phone", "WhatsApp ou telefone", "WhatsApp ou téléphone")} optional>
                    <input
                      name="phone"
                      type="tel"
                      value={contact.phone}
                      onChange={field("phone")}
                      autoComplete="tel"
                      className={fieldClass(false)}
                    />
                  </Field>
                  <Field label={t("Empresa", "Company", "Empresa", "Entreprise")} optional>
                    <input
                      name="company"
                      value={contact.company}
                      onChange={field("company")}
                      autoComplete="organization"
                      className={fieldClass(false)}
                    />
                  </Field>
                </div>
              </div>

              {error ? (
                <p
                  role="alert"
                  className="mt-5 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
                >
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={sending || cooldown > 0}
                className="btn-solid mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[15px] font-semibold disabled:cursor-not-allowed disabled:opacity-65"
              >
                {sending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
                {sending
                  ? t("Enviando…", "Sending…", "Enviando…", "Envoi…")
                  : cooldown > 0
                    ? t(
                        `Espere ${cooldown} s para enviar otro`,
                        `Wait ${cooldown}s before sending again`,
                        `Aguarde ${cooldown}s para enviar novamente`,
                        `Patientez ${cooldown} s avant un nouvel envoi`,
                      )
                    : mode === "cotizar"
                      ? t("Enviar solicitud de cotización", "Send quote request", "Enviar orçamento", "Envoyer le devis")
                      : t("Solicitar la sesión", "Request session", "Solicitar sessão", "Demander la session")}
              </button>

              <p className="mt-4 text-center text-sm text-muted-foreground">
                {t("¿Es urgente? ", "Need it urgently? ", "É urgente? ", "C'est urgent ? ")}
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  {t("Escríbanos por WhatsApp", "Chat with us on WhatsApp", "Fale conosco no WhatsApp", "Écrivez-nous sur WhatsApp")}
                </a>
              </p>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Success({ mode, email }: { mode: ContactMode; email: string }) {
  const { t } = useI18n();
  return (
    <div className="px-5 py-10 text-center sm:px-10">
      <CheckCircle2 className="mx-auto size-12 text-brand-cyan" aria-hidden />
      <Dialog.Title className="display-wide mt-4 text-2xl font-bold">
        {mode === "cotizar"
          ? t("Solicitud enviada", "Request sent", "Solicitação enviada", "Demande envoyée")
          : t("Sesión solicitada", "Session requested", "Sessão solicitada", "Session demandée")}
      </Dialog.Title>
      <p className="mx-auto mt-2 max-w-sm text-muted-foreground">
        {mode === "cotizar"
          ? t(
              "Revisamos su caso y le escribimos a ",
              "We'll review your case and email ",
              "Analisaremos seu caso e escreveremos para ",
              "Nous étudions votre besoin et vous écrirons à ",
            )
          : t(
              "Le confirmamos la fecha y la hora en ",
              "We'll confirm the date and time at ",
              "Confirmaremos a data e o horário em ",
              "Nous vous confirmerons la date et l'heure à ",
            )}
        <span className="font-medium text-foreground">{email}</span>.
      </p>
      <Dialog.Close className="btn-solid mt-7 inline-flex items-center rounded-xl px-6 py-3 text-[15px] font-semibold">
        {t("Listo", "Done", "Pronto", "Terminé")}
      </Dialog.Close>
    </div>
  );
}
