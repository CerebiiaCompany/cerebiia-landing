/**
 * Envío de formularios al correo con Web3Forms (https://web3forms.com).
 *
 * La clave de acceso se configura en la variable VITE_WEB3FORMS_ACCESS_KEY
 * (archivo .env.local en desarrollo, variables del proyecto en Lovable).
 * Web3Forms está pensado para usarse desde el navegador: la clave solo
 * permite enviar correos al buzón registrado, no leerlos.
 */

const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = import.meta.env["VITE_WEB3FORMS_ACCESS_KEY"] as string | undefined;

export const web3formsEnabled = Boolean(ACCESS_KEY);

type Web3FormsPayload = {
  /** Asunto del correo que llega a Cerebiia. */
  subject: string;
  /** Nombre de quien escribe. */
  name: string;
  /** Correo de quien escribe; Web3Forms lo usa como "responder a". */
  email: string;
  /** Resto de campos: cada uno aparece como una fila en el correo. */
  [field: string]: string;
};

export async function sendToWeb3Forms(payload: Web3FormsPayload): Promise<void> {
  if (!ACCESS_KEY) {
    throw new Error("Web3Forms no está configurado");
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      from_name: "Sitio web de Cerebiia",
      botcheck: "",
      ...payload,
    }),
  });

  const result = (await response.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
  } | null;

  if (!response.ok || !result?.success) {
    throw new Error(result?.message || "No se pudo enviar el formulario por correo");
  }
}

/**
 * Envía a Supabase y a Web3Forms al mismo tiempo. La solicitud cuenta como
 * recibida si al menos uno de los dos la registra.
 */
export async function submitEverywhere(
  saveToDatabase: () => Promise<unknown>,
  sendByEmail: () => Promise<void>,
  failureMessage: string,
): Promise<void> {
  const tasks = [saveToDatabase()];
  if (web3formsEnabled) tasks.push(sendByEmail());

  const results = await Promise.allSettled(tasks);
  results.forEach((result) => {
    if (result.status === "rejected") console.error("[formulario]", result.reason);
  });

  if (!results.some((result) => result.status === "fulfilled")) {
    throw new Error(failureMessage);
  }
}
