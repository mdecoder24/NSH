export type FormState =
  | { ok: true }
  | { ok: false; fieldErrors?: Record<string, string[]>; message?: string };

export type FormAction = (
  previous: FormState | null,
  formData: FormData,
) => Promise<FormState>;
