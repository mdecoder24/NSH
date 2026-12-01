"use client";

import type { FormEvent, ReactNode, RefObject } from "react";
import { ErrorSummary } from "@/components/forms/ErrorSummary";
import { Honeypot } from "@/components/forms/Honeypot";
import { Button } from "@/components/ui/Button";
import type { FormState } from "@/lib/formState";

export type FormShellProps = {
  label: string;
  submitLabel: string;
  errorCount: number;
  pending: boolean;
  state: FormState | null;
  formRef: RefObject<HTMLFormElement | null>;
  formAction: (formData: FormData) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
};

export function FormShell({
  label,
  submitLabel,
  errorCount,
  pending,
  state,
  formRef,
  formAction,
  onSubmit,
  children,
}: FormShellProps) {
  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      aria-label={label}
      className="relative rounded-card border border-line bg-surface p-5 shadow-card sm:p-8 md:p-10"
    >
      <noscript>
        <p className="mb-6 font-medium">
          Please turn on JavaScript to send this form.
        </p>
      </noscript>
      <ErrorSummary
        count={errorCount}
        message={
          errorCount === 0 && state && !state.ok ? state.message : undefined
        }
      />
      <Honeypot />
      <div className="grid gap-6 sm:grid-cols-2">{children}</div>
      <Button
        type="submit"
        disabled={pending}
        className="mt-8 w-full sm:w-auto"
      >
        {pending ? "Sending" : submitLabel}
      </Button>
    </form>
  );
}
