"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  type FormEvent,
} from "react";
import {
  useForm,
  type DefaultValues,
  type FieldValues,
  type Path,
} from "react-hook-form";
import type { z } from "zod";
import type { FormAction } from "@/lib/formState";
import { STARTED_AT_FIELD } from "@/lib/security/honeypot";

/** Focuses the first invalid control in page order. */
function focusFirst(form: HTMLFormElement | null, names: string[]) {
  const control = Array.from(form?.elements ?? []).find((el) =>
    names.includes(el.getAttribute("name") ?? ""),
  );
  if (control instanceof HTMLElement) control.focus();
}

/** Client validation with the shared schema, then the Server Action with the raw form data. */
export function useLeadForm<T extends FieldValues>(
  schema: z.ZodTypeAny,
  action: FormAction,
  defaultValues: DefaultValues<T>,
) {
  const [state, formAction, pending] = useActionState(action, null);
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);
  const form = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues,
    shouldFocusError: false,
  });
  const { setError, handleSubmit } = form;

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (!state || state.ok || !state.fieldErrors) return;
    const { fieldErrors } = state;
    for (const [name, messages] of Object.entries(fieldErrors)) {
      setError(name as Path<T>, { message: messages[0] });
    }
    focusFirst(formRef.current, Object.keys(fieldErrors));
  }, [state, setError]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void handleSubmit(
      () => {
        if (!formRef.current) return;
        const data = new FormData(formRef.current);
        data.set(STARTED_AT_FIELD, String(startedAt.current));
        startTransition(() => formAction(data));
      },
      (errors) => focusFirst(formRef.current, Object.keys(errors)),
    )(event);
  }

  return { form, formRef, formAction, onSubmit, pending, state };
}
