import type { ReactNode } from "react";

export type FieldA11y = {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};
export type FormFieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: (a11y: FieldA11y) => ReactNode;
};

export function FormField({
  id,
  label,
  hint,
  error,
  optional,
  className,
  children,
}: FormFieldProps) {
  const describedBy =
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") ||
    undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-semibold text-ink">
        {label}{" "}
        {optional ? (
          <span className="font-normal text-muted">(Optional)</span>
        ) : null}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy,
      })}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-small text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-small font-medium text-danger"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
