import { useEffect, useState } from "react";

const STORAGE_KEY = "cerebiia-form-guard";
const COOLDOWN_MS = 60_000; // 60 segundos entre envíos
const WINDOW_MS = 60 * 60 * 1000; // Ventana de 1 hora
const MAX_PER_HOUR = 5; // Máximo 5 envíos por hora por navegador
const DUPLICATE_MS = 10 * 60 * 1000; // Bloquea envíos idénticos por 10 min
const MIN_FILL_MS = 2_000; // Un humano tarda al menos 2 s en llenar el formulario

type GuardState = {
  timestamps: number[];
  lastFingerprint?: string;
  lastFingerprintAt?: number;
};

function readState(): GuardState {
  if (typeof window === "undefined") return { timestamps: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { timestamps: [] };
    const parsed = JSON.parse(raw) as Partial<GuardState>;
    const now = Date.now();
    const timestamps = Array.isArray(parsed.timestamps)
      ? parsed.timestamps.filter((t) => typeof t === "number" && now - t < WINDOW_MS)
      : [];
    return {
      timestamps,
      ...(typeof parsed.lastFingerprint === "string"
        ? { lastFingerprint: parsed.lastFingerprint }
        : {}),
      ...(typeof parsed.lastFingerprintAt === "number"
        ? { lastFingerprintAt: parsed.lastFingerprintAt }
        : {}),
    };
  } catch {
    return { timestamps: [] };
  }
}

function writeState(state: GuardState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Modo privado o almacenamiento lleno: continuamos sin romper el envío.
  }
}

export function getCooldownRemaining(): number {
  const { timestamps } = readState();
  const last = timestamps[timestamps.length - 1];
  if (!last) return 0;
  const remaining = COOLDOWN_MS - (Date.now() - last);
  return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
}

export type GuardBlockReason =
  | { kind: "honeypot" }
  | { kind: "too-fast" }
  | { kind: "cooldown"; seconds: number }
  | { kind: "rate-limit" }
  | { kind: "duplicate" };

/** Verifica honeypot, tiempo mínimo, cooldown, límite horario y duplicados. */
export function checkFormGuard({
  honeypot,
  mountedAt,
  fingerprint,
}: {
  honeypot: string;
  mountedAt: number;
  fingerprint: string;
}): GuardBlockReason | null {
  if (honeypot.trim().length > 0) return { kind: "honeypot" };

  const now = Date.now();
  if (now - mountedAt < MIN_FILL_MS) return { kind: "too-fast" };

  const state = readState();
  const last = state.timestamps[state.timestamps.length - 1];
  if (last && now - last < COOLDOWN_MS) {
    return { kind: "cooldown", seconds: Math.ceil((COOLDOWN_MS - (now - last)) / 1000) };
  }

  if (state.timestamps.length >= MAX_PER_HOUR) {
    return { kind: "rate-limit" };
  }

  if (
    state.lastFingerprint === fingerprint &&
    state.lastFingerprintAt &&
    now - state.lastFingerprintAt < DUPLICATE_MS
  ) {
    return { kind: "duplicate" };
  }

  return null;
}

/** Registra un envío exitoso y notifica a todos los formularios abiertos. */
export function recordFormSubmission(fingerprint: string) {
  const state = readState();
  const now = Date.now();
  writeState({
    timestamps: [...state.timestamps, now],
    lastFingerprint: fingerprint,
    lastFingerprintAt: now,
  });
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("cerebiia:form-cooldown"));
  }
}

/** Hook reactivo con cuenta regresiva en segundos durante el cooldown. */
export function useFormCooldown() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const sync = () => setSeconds(getCooldownRemaining());
    sync();
    window.addEventListener("cerebiia:form-cooldown", sync);
    const interval = window.setInterval(() => {
      const next = getCooldownRemaining();
      setSeconds((prev) => (prev === next ? prev : next));
    }, 1000);
    return () => {
      window.removeEventListener("cerebiia:form-cooldown", sync);
      window.clearInterval(interval);
    };
  }, []);

  return seconds;
}

type Translator = (es: string, en: string, pt?: string, fr?: string) => string;

export function guardErrorMessage(reason: Exclude<GuardBlockReason, { kind: "honeypot" }>, t: Translator) {
  switch (reason.kind) {
    case "too-fast":
      return t(
        "Por favor tómese un momento para revisar sus datos antes de enviar.",
        "Please take a moment to review your details before submitting.",
        "Por favor, revise seus dados com calma antes de enviar.",
        "Veuillez prendre un instant pour vérifier vos informations avant d'envoyer.",
      );
    case "cooldown":
      return t(
        `Ya recibimos un envío reciente. Espere ${reason.seconds} s antes de enviar otro.`,
        `We just received a submission. Please wait ${reason.seconds}s before sending another.`,
        `Recebemos um envio recente. Aguarde ${reason.seconds}s antes de enviar outro.`,
        `Nous venons de recevoir un envoi. Patientez ${reason.seconds} s avant d'en envoyer un autre.`,
      );
    case "rate-limit":
      return t(
        "Alcanzó el límite de envíos por hora. Si es urgente, escríbanos por WhatsApp.",
        "You've reached the hourly submission limit. For urgent matters, reach out on WhatsApp.",
        "Você atingiu o limite de envios por hora. Se for urgente, fale conosco pelo WhatsApp.",
        "Vous avez atteint la limite horaire d'envois. Pour toute urgence, écrivez-nous sur WhatsApp.",
      );
    case "duplicate":
      return t(
        "Ya enviamos esta misma solicitud hace unos minutos. Pronto le responderemos.",
        "We already sent this exact request a few minutes ago. We'll be in touch shortly.",
        "Já enviamos esta mesma solicitação há alguns minutos. Responderemos em breve.",
        "Nous avons déjà envoyé cette demande il y a quelques minutes. Nous vous répondrons rapidement.",
      );
  }
}

/** Detecta texto repetitivo o sin contenido real (ej. "aaaaaaaaaa", "123123123"). */
export function isMeaningfulText(text: string, minLength: number): boolean {
  const clean = text.trim().replace(/\s+/g, " ");
  if (clean.length < minLength) return false;
  // Debe tener al menos 5 caracteres distintos (bloquea "aaaaaaaaaaaa")
  const unique = new Set(clean.toLowerCase().replace(/\s/g, ""));
  if (unique.size < 5) return false;
  // Debe contener al menos 3 letras
  const letters = clean.match(/\p{L}/gu);
  return (letters?.length ?? 0) >= 3;
}
