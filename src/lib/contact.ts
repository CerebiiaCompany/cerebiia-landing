/** Datos de contacto de Cerebiia, en un solo lugar. */

export const CONTACT_EMAIL = "contacto@cerebiia.com";

export const WHATSAPP_NUMBER = "573209576723";
export const WHATSAPP_DISPLAY = "+57 320 957 6723";

const DEFAULT_MESSAGE =
  "Hola, vengo de la página web de Cerebiia y me gustaría hablar sobre un proyecto.";

export function whatsappUrl(message: string = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
