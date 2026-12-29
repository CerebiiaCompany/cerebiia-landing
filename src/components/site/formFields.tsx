import { useI18n } from "@/lib/i18n";
import type { ReactNode } from "react";

export function Field({
  label,
  optional,
  children,
}: {
  label: string;
  optional?: boolean;
  children: ReactNode;
}) {
  const { t } = useI18n();
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">
        {label}
        {optional ? (
          <span className="font-normal text-muted-foreground">
            {" "}
            {t("(opcional)", "(optional)", "(opcional)", "(facultatif)")}
          </span>
        ) : null}
      </span>
      {children}
    </label>
  );
}

export function Chips({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium">{label}</legend>
      <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
        {options.map((option) => {
          const active = option.id === value;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.id)}
              className={`rounded-xl border px-2.5 py-2 text-center text-xs leading-tight transition-colors sm:rounded-full sm:px-3.5 sm:py-1.5 sm:text-left sm:text-sm ${
                active
                  ? "border-brand-cyan bg-brand-cyan/10 font-medium text-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
