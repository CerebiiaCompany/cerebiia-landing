import { z } from "zod";

const shortText = z.string().trim().max(200);
const longText = z.string().trim().max(2000);

const validName = z
  .string()
  .trim()
  .min(2, "Escriba su nombre")
  .max(120)
  .refine((v) => (v.match(/\p{L}/gu)?.length ?? 0) >= 2, "Escriba un nombre válido");

const validEmail = z
  .string()
  .trim()
  .toLowerCase()
  .email("Correo inválido")
  .max(255)
  .refine((v) => !v.includes(".."), "Correo inválido");

const validOptionalPhone = z
  .string()
  .trim()
  .max(40)
  .optional()
  .default("")
  .refine((v) => {
    if (!v) return true;
    if (!/^[+\d\s().-]+$/.test(v)) return false;
    const digits = v.replace(/\D/g, "");
    return digits.length >= 7 && digits.length <= 15;
  }, "Teléfono inválido");

const validFutureDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Seleccione una fecha")
  .refine((value) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${value}T00:00:00`);
    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + 180);
    return !Number.isNaN(chosen.getTime()) && chosen >= today && chosen <= maxDate;
  }, "Seleccione una fecha válida a partir de hoy");

const meaningfulTopic = z
  .string()
  .trim()
  .min(6, "Cuéntenos el tema")
  .max(300)
  .refine((v) => {
    const unique = new Set(v.toLowerCase().replace(/\s/g, ""));
    return unique.size >= 4 && (v.match(/\p{L}/gu)?.length ?? 0) >= 3;
  }, "Describa brevemente el tema");

export const quoteSchema = z.object({
  fullName: validName,
  company: shortText.optional().default(""),
  email: validEmail,
  phone: validOptionalPhone,
  projectType: z.string().trim().min(1).max(60),
  scopeModules: z.array(z.string().trim().max(60)).max(30).default([]),
  platforms: z.array(z.string().trim().max(60)).max(10).default([]),
  integrations: z.array(z.string().trim().max(60)).max(20).default([]),
  urgency: z.string().trim().min(1).max(40),
  budgetRange: shortText.optional().default(""),
  botcheck: z.string().max(0).optional().default(""),
  brief: z.object({
    objective: longText.default(""),
    users: longText.default(""),
    mustHaves: longText.default(""),
    references: longText.default(""),
    deliverables: longText.default(""),
  }),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export const appointmentSchema = z.object({
  fullName: validName,
  company: shortText.optional().default(""),
  email: validEmail,
  phone: validOptionalPhone,
  preferredDate: validFutureDate,
  timeSlot: z.string().trim().min(1).max(40),
  channel: z.string().trim().min(1).max(40),
  topic: meaningfulTopic,
  notes: longText.optional().default(""),
  botcheck: z.string().max(0).optional().default(""),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export const statusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum([
    "nuevo",
    "contactado",
    "en_propuesta",
    "cerrado",
    "descartado",
    "solicitada",
    "confirmada",
    "realizada",
    "cancelada",
  ]),
  kind: z.enum(["quote", "appointment"]),
});
