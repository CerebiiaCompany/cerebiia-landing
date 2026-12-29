/** Estilo de los campos en todos los formularios de contacto. */
export const inputClass =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-[15px] text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/25";

export const inputErrorClass =
  "border-destructive/80 ring-2 ring-destructive/20 focus:border-destructive focus:ring-destructive/25";

export function fieldClass(invalid: boolean, extra = "") {
  return `${inputClass}${invalid ? ` ${inputErrorClass}` : ""}${extra ? ` ${extra}` : ""}`;
}
