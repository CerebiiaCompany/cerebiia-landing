import { useServerFn } from "@tanstack/react-start";
import { PROJECT_TYPES } from "@/lib/estimate";
import { isMeaningfulText } from "@/lib/formGuard";
import { useI18n } from "@/lib/i18n";
import { submitQuote } from "@/lib/leads.functions";
import { quoteSchema } from "@/lib/leads.schemas";
import { sendToWeb3Forms, submitEverywhere } from "@/lib/web3forms";

export type QuoteRequest = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  need: string;
};

type Translator = (es: string, en: string, pt?: string, fr?: string) => string;

/** Traduce errores de Zod por campo a los 4 idiomas de la landing. */
export function translateValidationError(
  field: PropertyKey | undefined,
  t: Translator,
): string {
  switch (field) {
    case "fullName":
      return t(
        "Escriba su nombre.",
        "Please enter your name.",
        "Informe seu nome.",
        "Veuillez indiquer votre nom.",
      );
    case "email":
      return t(
        "Ingrese un correo válido.",
        "Please enter a valid email address.",
        "Informe um e-mail válido.",
        "Veuillez saisir une adresse e-mail valide.",
      );
    case "phone":
      return t(
        "Ingrese un teléfono válido (7 a 15 dígitos) o déjelo vacío.",
        "Enter a valid phone number (7–15 digits) or leave it blank.",
        "Informe um telefone válido (7 a 15 dígitos) ou deixe em branco.",
        "Indiquez un numéro valide (7 à 15 chiffres) ou laissez vide.",
      );
    case "preferredDate":
      return t(
        "Seleccione una fecha válida a partir de hoy.",
        "Please select a valid date starting from today.",
        "Selecione uma data válida a partir de hoje.",
        "Veuillez choisir une date valide à partir d'aujourd'hui.",
      );
    case "topic":
      return t(
        "Cuéntenos brevemente el tema de la sesión.",
        "Please tell us the session topic.",
        "Informe brevemente o tema da sessão.",
        "Indiquez brièvement le sujet de la session.",
      );
    default:
      return t(
        "Revise los datos ingresados.",
        "Please check the information provided.",
        "Verifique os dados informados.",
        "Veuillez vérifier les informations saisies.",
      );
  }
}

/** Valida la cotización corta. Devuelve el problema en palabras o null si está lista. */
function parseQuote({ need, projectType, ...contact }: QuoteRequest, t: Translator) {
  const parsed = quoteSchema.safeParse({
    ...contact,
    projectType,
    scopeModules: [],
    platforms: [],
    integrations: [],
    urgency: "normal",
    budgetRange: "por-definir",
    brief: { objective: need, users: "", mustHaves: "", references: "", deliverables: "" },
  });
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    return {
      data: null,
      error: translateValidationError(parsed.error.issues[0]?.path[0], t),
      field,
    };
  }
  if (!isMeaningfulText(need, 15)) {
    return {
      data: null,
      error: t(
        "Cuéntenos en al menos una frase clara qué necesita (mín. 15 caracteres).",
        "Tell us clearly in at least one sentence what you need (min. 15 characters).",
        "Conte em pelo menos uma frase clara do que precisa (mín. 15 caracteres).",
        "Expliquez clairement votre besoin en une phrase (min. 15 caractères).",
      ),
      field: "need",
    };
  }
  return { data: parsed.data, error: null, field: null };
}

/**
 * Envío de la cotización corta, compartido por el modal y el cierre de la página.
 * `validate` devuelve el error o null; `send` lanza si ningún canal la recibió.
 */
export function useSendQuote() {
  const { t } = useI18n();
  const saveQuote = useServerFn(submitQuote);

  const validate = (request: QuoteRequest) => parseQuote(request, t).error;
  const validateDetailed = (request: QuoteRequest) => {
    const result = parseQuote(request, t);
    return result.error ? { message: result.error, field: result.field } : null;
  };

  const send = async (request: QuoteRequest) => {
    const { data } = parseQuote(request, t);
    if (!data) throw new Error("Cotización incompleta");
    const typeLabel =
      PROJECT_TYPES.find((type) => type.id === data.projectType)?.label ?? data.projectType;
    await submitEverywhere(
      () => saveQuote({ data }),
      () =>
        sendToWeb3Forms({
          subject: `Nueva cotización: ${data.fullName}${data.company ? ` (${data.company})` : ""}`,
          name: data.fullName,
          email: data.email,
          Empresa: data.company || "-",
          Teléfono: data.phone || "-",
          "Tipo de proyecto": typeLabel,
          "Lo que necesita": request.need.trim(),
        }),
      "No pudimos enviar su solicitud.",
    );
    return data.email;
  };

  return { validate, validateDetailed, send };
}
