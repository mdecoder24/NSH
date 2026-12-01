import Link from "next/link";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Checkbox } from "@/components/ui/Checkbox";

export type ConsentFieldProps = {
  id: string;
  error?: string;
  registration: UseFormRegisterReturn;
};

export function ConsentField({ id, error, registration }: ConsentFieldProps) {
  return (
    <div>
      <Checkbox
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        label={
          <>
            I agree that NovaSkillHub may use these details to respond to me, as
            described in the{" "}
            <Link
              href="/privacy"
              className="font-medium text-primary underline underline-offset-4"
            >
              privacy notice
            </Link>
            .
          </>
        }
        {...registration}
      />
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1 text-small font-medium text-danger"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
