"use client";

import { useT } from "@/lib/i18n/client";
import type { ComponentProps } from "react";

type InputProps = ComponentProps<"input"> & { label: string; hint?: string };

/** An input with its label. `name` is also used as the id. */
export const TextField = ({ label, hint, name, ...props }: InputProps) => (
  <div>
    <label htmlFor={name} className="field-label">
      {label}
    </label>
    <input
      id={name}
      name={name}
      aria-describedby={hint ? `${name}-hint` : undefined}
      className="field"
      {...props}
    />
    {hint && (
      <p id={`${name}-hint`} className="mt-1.5 text-sm text-muted">
        {hint}
      </p>
    )}
  </div>
);

type SelectProps = ComponentProps<"select"> & {
  label: string;
  options: string[];
};

export const SelectField = ({
  label,
  options,
  name,
  ...props
}: SelectProps) => {
  const t = useT();
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label}
      </label>
      <select id={name} name={name} className="field" {...props}>
        <option value="" disabled>
          {t("Choose one")}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {t(option)}
          </option>
        ))}
      </select>
    </div>
  );
};
